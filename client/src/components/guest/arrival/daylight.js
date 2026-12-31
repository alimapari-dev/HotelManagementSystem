import * as T from "three";

// Calibrated once against the aerial lighting study. Bake coordinates belong
// to the model, never the guest's lens or current browser size.
function projector(eye, look, fov, aspect) {
  const camera = new T.PerspectiveCamera(fov, aspect, 0.1, 1200);
  camera.position.fromArray(eye);
  camera.lookAt(...look);
  camera.updateMatrixWorld();
  return new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
}

const aerial = projector([0, 117.67368, 155.76463], [0, 25.79305, -8.70611], 42.39605, 1600 / 820);

const lighting = `
  uniform sampler2D survey, wings;
  uniform mat4 surveyCamera;
  varying vec3 sitePoint;
  vec3 daylight(vec3 base) {
    if(cameraPosition.y<1.75 || sitePoint.z>57.) return base;
    float height=cameraPosition.y;
    float x=abs(sitePoint.x), y=sitePoint.y, z=sitePoint.z;
    if(sitePoint.x<-56. && y>25.46 && z>-.02 && z<.08) return base;
    // Each stone shoulder has two sets of four bays. Match the 4.875 m
    // model pitch to one source bay, including its reveals and lintels.
    if(z>=-.56 && z<-.01 && y>5.08 && x>=36. && x<75.1) {
      float u=(x-36.)/4.875;
      float band=4.-abs(4.-u);
      // The atlas keeps only the outer 400 px of each shoulder.
      float column=sitePoint.x<0. ? 373.-83.*band : 427.+83.*band;
      float row=66.+(23.65-y)*17.04;
      vec3 stone=texture2D(wings,vec2(column/800.,1.-row/400.)).rgb;
      return mix(base,stone*vec3(.89,.957,1.),.88*smoothstep(2.,12.,height));
    }
    // Let the curtain wall shade its own moving reflections. A projected
    // facade photograph here would pin trees and clouds onto the panes.
    if(x<=36.01 && z>=-1.33 && z<3.92 && y>=6. && y<25.69) return base;
    if(height<=8.) return base;
    vec4 q=surveyCamera*vec4(sitePoint,1.);
    vec2 uv=q.xy/q.w*.5+.5;
    vec2 edge=min(uv,1.-uv);
    float bounds=smoothstep(.002,.056,min(edge.x,edge.y));
    float above=smoothstep(8.,44.,height);
    float front=(1.-smoothstep(3.7,6.,z))*smoothstep(-6.,-2.,z);
    uv.y-=front*(1.-smoothstep(0.,26.7,y))*.013;
    uv.x+=front*(uv.x-.5)*mix(.014,-.003,smoothstep(34.,74.,x));
    vec3 sunlit=texture2D(survey,uv,-.26).rgb;
    float street=smoothstep(41.,47.,z-.053*sitePoint.x);
    return mix(base,sunlit,bounds*above*.94*(1.-street));
  }`;

// Most of the distant architecture is matte and already lit by the survey.
// Shade each face from the sun direction at its vertices. Keep window
// reflections, wet materials and all close-up finishes on their own shaders.
function matte(original, uniforms) {
  const map = original.map;
  return new T.ShaderMaterial({
    uniforms: {
      ...uniforms,
      finish: { value: map },
      paint: { value: original.color },
      repeat: { value: map?.repeat ?? new T.Vector2(1, 1) },
      offset: { value: map?.offset ?? new T.Vector2() },
    },
    defines: map ? { SURFACE: 1 } : {},
    vertexShader: `
      uniform vec3 paint;
      uniform vec2 repeat, offset;
      varying vec3 sitePoint, diffuse;
      varying vec2 surface;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.);
        sitePoint=p.xyz;
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        float sun=max(0.,dot(n,normalize(vec3(-116.,99.,59.))));
        diffuse=paint*(vec3(.28,.32,.4)+sun*vec3(.77,.62,.47));
        surface=uv*repeat+offset;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: lighting + `
      uniform sampler2D finish;
      varying vec3 diffuse;
      varying vec2 surface;
      void main(){
        vec3 color=diffuse;
        #ifdef SURFACE
          color*=texture2D(finish,surface).rgb;
        #endif
        float fog=smoothstep(115.,870.,distance(cameraPosition,sitePoint));
        gl_FragColor=vec4(mix(color,vec3(.31,.38,.5),fog),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=daylight(gl_FragColor.rgb);
      }`,
  });
}

export function applyDaylight(studio, maps, groups) {
  const owned = new Set(Object.values(studio.m));
  const uniforms = {
    wings: { value: maps.wings },
    survey: { value: maps["court-day"] },
    surveyCamera: { value: aerial },
  };
  const cheap = new Map();
  const [facade, woods] = groups;
  for (const group of groups)
    group.traverse((obj) => {
      if (!obj.isInstancedMesh) return;
      const mat = obj.material;
      if ((group === facade || group === woods) && mat.isMeshStandardMaterial &&
        !mat.transparent && mat.metalness < 0.5 && mat !== studio.m.water) {
        if (!cheap.has(mat)) {
          const surface = matte(mat, uniforms);
          cheap.set(mat, surface);
          studio.owned.push(surface);
        }
        obj.material = cheap.get(mat);
        return;
      }
      if (!owned.has(mat) || mat.transparent || mat.alphaTest || mat.isMeshBasicMaterial) return;
      owned.delete(mat);
      const prior = mat.onBeforeCompile;
      const key = mat.customProgramCacheKey();
      mat.customProgramCacheKey = () => "arrival-daylight:" + key;
      mat.onBeforeCompile = function (shader, renderer) {
        prior.call(this, shader, renderer);
        Object.assign(shader.uniforms, uniforms);
        const project = "#include <project_vertex>";
        const assign = `
        #ifdef USE_INSTANCING
          sitePoint=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          sitePoint=(modelMatrix*vec4(position,1.)).xyz;
        #endif
      `;
        shader.vertexShader =
          "varying vec3 sitePoint;\n" +
          (mat.isShaderMaterial
            ? shader.vertexShader.replace(/void main\(\)\s*\{/, "void main(){\n" + assign)
            : shader.vertexShader.replace(project, project + "\n" + assign));
        const finish = mat.isShaderMaterial ? "#include <colorspace_fragment>" : "#include <fog_fragment>";
        shader.fragmentShader =
          lighting +
          "\n" +
          shader.fragmentShader.replace(finish, finish + "\n gl_FragColor.rgb=daylight(gl_FragColor.rgb);");
      };
    });
}
