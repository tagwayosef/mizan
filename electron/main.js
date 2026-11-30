const {app,BrowserWindow,Menu,dialog}=require('electron');const path=require('path');
function create(){const w=new BrowserWindow({width:1366,height:850,title:'ميزان | MIZAN',icon:path.join(__dirname,'build/icon.ico'),webPreferences:{contextIsolation:true,nodeIntegration:false}});
 Menu.setApplicationMenu(null);w.loadFile(path.join(__dirname,'app/index.html'));
 // السماح بنوافذ الطباعة وتنزيل الملفات (Excel / النسخ الاحتياطي) كما في المتصفح
 w.webContents.session.on('will-download',(e,item)=>{item.setSaveDialogOptions({defaultPath:path.join(app.getPath('documents'),item.getFilename())})})}
app.whenReady().then(create);app.on('window-all-closed',()=>app.quit());
