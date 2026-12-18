"""""" # start delvewheel patch
def _delvewheel_patch_1_13_2():
    import os
    if os.path.isdir(libs_dir := os.path.abspath(os.path.join(os.path.dirname(__file__), os.pardir, 'embreex.libs'))):
        os.add_dll_directory(libs_dir)


_delvewheel_patch_1_13_2()
del _delvewheel_patch_1_13_2
# end delvewheel patch

def __getattr__(name: str):
    global __version__

    if name == "__version__":
        from importlib.metadata import version as _get_version

        __version__ = _get_version("embreex")  # cache in module dict
        return __version__
    raise AttributeError(name)
