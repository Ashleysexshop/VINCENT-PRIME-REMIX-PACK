const {app,BrowserWindow,Menu,shell}=require('electron');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
function win(){
  const w=new BrowserWindow({width:1280,height:820,backgroundColor:'#070709',title:'Vincent Prime DJ',autoHideMenuBar:true,webPreferences:{contextIsolation:true,sandbox:true}});
  Menu.setApplicationMenu(null);w.loadFile('app/index.html');
  w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:'deny'}});
}
app.whenReady().then(win);app.on('window-all-closed',()=>app.quit());
