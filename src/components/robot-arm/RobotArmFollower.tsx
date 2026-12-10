import { Component, type ErrorInfo, type ReactNode, useEffect, useRef } from "react";
import RobotArmScene from "./RobotArmScene";
import type { CursorPosition } from "./robotArmTypes";

type ErrorBoundaryState = {
  failed: boolean;
};

class RobotArmErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("The decorative robot arm could not be rendered.", error, errorInfo);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="robot-webgl-fallback" role="status">
          3D arm unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

export default function RobotArmFollower() {
  const cursor = useRef<CursorPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const trackPointer = (event: PointerEvent) => {
      cursor.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      cursor.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };

    window.addEventListener("pointermove", trackPointer, { passive: true });
    return () => window.removeEventListener("pointermove", trackPointer);
  }, []);

  return (
    <div className="robot-arm-follower" aria-hidden="true">
      <RobotArmErrorBoundary>
        <RobotArmScene cursor={cursor} />
      </RobotArmErrorBoundary>
    </div>
  );
}
