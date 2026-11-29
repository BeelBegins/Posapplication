import { frappeMessageFromBody } from "../../core/http";

/** Translate known capture failures, including responses from older HR servers. */
export function hrErrorMessage(body: Record<string, unknown>, fallback: string): string {
  const message = frappeMessageFromBody(body, fallback)
    .replace(/^frappe\.exceptions\.[A-Za-z]+:\s*/, "");
  if (/Face was too small or low confidence\.?/i.test(message)) {
    return "Move closer so your face fills more of the photo. Face a light source, keep still, then try again.";
  }
  if (/No face was detected in the capture\.?/i.test(message)) {
    return "We couldn’t find your face. Look straight at the camera, keep your whole face visible and try again in good light.";
  }
  if (/Too many faces were detected\./i.test(message)) {
    return "Keep only the person being photographed in view, then try again.";
  }
  if (/Face did not match the enrolled employee template\.?/i.test(message)) {
    return "The face didn’t match the selected employee. Check the employee, look straight at the camera and try again in good light.";
  }
  return message;
}
