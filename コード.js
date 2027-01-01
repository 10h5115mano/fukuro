function getDataFileId_() {
  const id = PropertiesService.getScriptProperties().getProperty("DATA_FILE_ID");
  if (!id) {
    throw new Error("スクリプトプロパティに DATA_FILE_ID が設定されてへんよ");
  }
  return id;
}

function doGet() {
  return HtmlService.createTemplateFromFile("index")
    .evaluate()
    .setTitle("梟書茶房 円環マップ")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function loadJsonFromDrive() {
  const fileId = getDataFileId_();
  const file = DriveApp.getFileById(fileId);
  const text = file.getBlob().getDataAsString("UTF-8").trim();
  if (!text) return null;
  return JSON.parse(text);
}

function saveJsonToDrive(dataObj) {
  const fileId = getDataFileId_();
  const file = DriveApp.getFileById(fileId);
  const jsonText = JSON.stringify(dataObj, null, 2);
  file.setContent(jsonText);
  return { ok: true, updatedAt: new Date().toISOString() };
}