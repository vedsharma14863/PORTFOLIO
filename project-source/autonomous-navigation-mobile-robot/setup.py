from glob import glob
from setuptools import find_packages, setup

package_name = "desk_bud_navigation"

setup(
    name=package_name,
    version="0.1.0",
    packages=find_packages(exclude=["test"]),
    data_files=[
        ("share/ament_index/resource_index/packages", ["resource/" + package_name]),
        ("share/" + package_name, ["package.xml"]),
        ("share/" + package_name + "/launch", glob("launch/*.launch.py")),
        ("share/" + package_name + "/config", glob("config/*.yaml")),
    ],
    install_requires=["setuptools"],
    zip_safe=True,
    maintainer="Ved Vrutt",
    maintainer_email="vedsharma14863@gmail.com",
    description="ROS 2 Humble mobile robot base, SLAM, navigation, and camera starter.",
    license="MIT",
    entry_points={
        "console_scripts": [
            "base_driver = desk_bud_navigation.base_driver:main",
            "camera_perception = desk_bud_navigation.camera_perception:main",
        ],
    },
)
