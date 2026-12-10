from pathlib import Path

import cv2
import rclpy
from cv_bridge import CvBridge
from rclpy.node import Node
from sensor_msgs.msg import Image


class CameraPerception(Node):
    def __init__(self) -> None:
        super().__init__("camera_perception")
        self.declare_parameter("image_topic", "/camera/image_raw")
        self.declare_parameter("model_path", "")
        self.declare_parameter("labels_path", "")
        self.bridge = CvBridge()
        self.net = None
        self.labels = []

        model_path = self.get_parameter("model_path").value
        labels_path = self.get_parameter("labels_path").value
        if model_path and labels_path:
            if not Path(model_path).is_file() or not Path(labels_path).is_file():
                raise FileNotFoundError("Configured ONNX model or labels file does not exist")
            self.net = cv2.dnn.readNetFromONNX(model_path)
            self.labels = Path(labels_path).read_text(encoding="utf-8").splitlines()
        else:
            self.get_logger().warning(
                "No ONNX model/labels configured; camera frames will be received without inference"
            )

        topic = self.get_parameter("image_topic").value
        self.subscription = self.create_subscription(Image, topic, self.on_image, 10)

    def on_image(self, message: Image) -> None:
        frame = self.bridge.imgmsg_to_cv2(message, desired_encoding="bgr8")
        if self.net is None:
            return

        height, width = frame.shape[:2]
        blob = cv2.dnn.blobFromImage(
            frame, scalefactor=1.0 / 255.0, size=(224, 224),
            mean=(0.0, 0.0, 0.0), swapRB=True, crop=False,
        )
        self.net.setInput(blob)
        scores = self.net.forward().reshape(-1)
        if scores.size == 0:
            self.get_logger().warning("The configured model returned no scores")
            return
        best_index = int(scores.argmax())
        if best_index >= len(self.labels):
            self.get_logger().error("Model output index has no matching label")
            return
        self.get_logger().info(
            f"Frame {width}x{height}: {self.labels[best_index]} "
            f"(score={float(scores[best_index]):.3f})"
        )


def main(args=None) -> None:
    rclpy.init(args=args)
    node = CameraPerception()
    try:
        rclpy.spin(node)
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == "__main__":
    main()
