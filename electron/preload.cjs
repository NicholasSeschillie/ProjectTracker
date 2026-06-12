const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("projectTrackerDesktop", {
  platform: process.platform,
});
