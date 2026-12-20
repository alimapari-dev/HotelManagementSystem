"""Rebuild the optional presentation backup with ReportLab, Pillow and pypdfium2.

Run from the project root in PowerShell with local MongoDB and Chrome available.
    $env:QA_IMAGES = "tmp/judges/screens"
    node qa/presentation.mjs
    node qa/presentation.mjs audit
    python qa/export-visuals.py
"""

from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import ImageReader
import pypdfium2
from PIL import Image
pages=[
("01  Introduction","welcome"),
("02  The 32-minute Wi-Fi repair","timeline"),
("03  Five panels","roles"),
("04  Issue the stay code","checkin"),
("04  Route Wi-Fi to IT","ticket"),
("05  Assign a technician","dispatch"),
("05  Staff alert","assignment"),
("05  Work in progress","inprogress"),
("05  Private dispute","resolved"),
("06  Trace and rotate the suite","suite"),
("06  Review detected rooms and scale","import"),
("07  Published buffet and alternatives","breakfast"),
("07  Breakfast alternative","menu"),
("07  Queue and preparation time","estimate"),
("07  Meal ready","ready"),
("08  Gym panorama and location report","gym"),
("09  Compare the owner task","comparison"),
("09  Service history and private feedback","history"),
("10  Pilot measures","measures"),
("10  Proposed price and time saved","pilot"),
("11  Voice roadmap and example cost","voice"),
("11  Ambiguous request for review","ambiguity"),
("11  Confirmed maintenance assignment","technician"),
("02  Closing and questions","closing")]
screens = Path("tmp/judges/screens")
missing = [slug for _, slug in pages if not (screens / (slug + ".png")).is_file()]
if missing:
    raise SystemExit("Generate the presentation and audit captures first.\n" + __doc__)
dest='qa/Hackathon-visuals.pdf'
pdf=Canvas(dest,pagesize=(960,540),pageCompression=1)
pdf.setTitle("Hotel Management System | Hackathon visuals")
pdf.setAuthor("Hotel Management System")
pdf.setSubject("Sample property walkthrough and proposed pilot")
for title,slug in pages:
    img=ImageReader(str(screens / (slug + '.png')))
    assert img.getSize()==((1366,768) if slug=="import" else (1920,1080)),(slug,img.getSize())
    pdf.bookmarkPage(slug)
    pdf.addOutlineEntry(title,slug)
    if slug=="import":
        pdf.setFillColorRGB(.035,.11,.145)
        pdf.rect(0,0,960,540,stroke=0,fill=1)
        pdf.setFillColorRGB(.52,.94,.78)
        pdf.setFont("Helvetica-Bold",11)
        pdf.drawString(86,510,"06    GARDEN ANNEX    /    OWNER REVIEW")
        pdf.setFillColorRGB(.98,.99,.97)
        pdf.setFont("Helvetica-Bold",21)
        pdf.drawString(86,482,"Check the six corners of Room 204 before publishing.")
        pdf.drawImage(img,86,23,788,443)
    else:
        pdf.drawImage(img,0,0,960,540)
    pdf.showPage()
pdf.save()
doc=pypdfium2.PdfDocument(dest)
assert len(doc)==len(pages)
for group in range((len(pages)+9)//10):
    sheet=Image.new('RGB',(900,1265),'white')
    for j in range(10):
        if group*10+j>=len(doc):break
        page=doc[group*10+j]
        bitmap=page.render(scale=450/960)
        sheet.paste(bitmap.to_pil(),((j%2)*450,(j//2)*253))
    sheet=sheet.crop((0,0,900,min(1265,((len(pages)-group*10+1)//2)*253)))
    sheet.save('tmp/judges/review'+str(group)+'.png')
print(len(doc),Path(dest).stat().st_size)
