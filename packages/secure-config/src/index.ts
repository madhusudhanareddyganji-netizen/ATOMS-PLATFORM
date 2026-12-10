// Preview configuration cannot enable business operations or bind externally.
export function previewConfig(port:number) {
  if (!Number.isInteger(port) || (port!==0 && (port<4000 || port>4006))) throw new Error("Invalid preview port");
  return Object.freeze({host:"127.0.0.1",port,businessOperations:false,aiEnabled:false,maxHeaderSize:8192,requestTimeout:5000,headersTimeout:5000});
}
