export function getDeviceId() {
  let id = localStorage.getItem("deviceId");

  if (!id) {
    id = "device-" + Math.random().toString(36).substring(2, 10);
    localStorage.setItem("deviceId", id);
  }

  return id;
}
