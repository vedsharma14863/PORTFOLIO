from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch.substitutions import PathJoinSubstitution
from launch_ros.actions import Node
from launch_ros.substitutions import FindPackageShare


def generate_launch_description() -> LaunchDescription:
    package_share = FindPackageShare("desk_bud_navigation")
    hardware_config = PathJoinSubstitution([
        package_share,
        "config",
        "hardware.yaml",
    ])
    camera_config = PathJoinSubstitution([
        package_share,
        "config",
        "camera.yaml",
    ])
    slam_config = PathJoinSubstitution([
        package_share,
        "config",
        "slam_toolbox.yaml",
    ])
    nav2_config = PathJoinSubstitution([
        package_share,
        "config",
        "nav2_params.yaml",
    ])
    rviz_config = PathJoinSubstitution([
        FindPackageShare("nav2_bringup"),
        "rviz",
        "nav2_default_view.rviz",
    ])

    nav2_navigation = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(PathJoinSubstitution([
            FindPackageShare("nav2_bringup"),
            "launch",
            "navigation_launch.py",
        ])),
        launch_arguments={
            "params_file": nav2_config,
            "use_sim_time": "false",
        }.items(),
    )

    return LaunchDescription([
        Node(
            package="desk_bud_navigation",
            executable="base_driver",
            name="l298n_differential_drive",
            output="screen",
            parameters=[hardware_config],
        ),
        Node(
            package="desk_bud_navigation",
            executable="camera_perception",
            name="camera_perception",
            output="screen",
            parameters=[camera_config],
        ),
        Node(
            package="slam_toolbox",
            executable="async_slam_toolbox_node",
            name="slam_toolbox",
            output="screen",
            parameters=[slam_config],
        ),
        nav2_navigation,
        Node(
            package="rviz2",
            executable="rviz2",
            name="rviz2",
            output="screen",
            arguments=["-d", rviz_config],
        ),
    ])
