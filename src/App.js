/* 
git 的本地操作
1. 初始化 git init
注意：1. 空文件夹git不管
      2. 使用cra方式创建react项目会自动初始化git仓库，其他文件夹如果要被git管理需要先初始化 

2. git仓库的基本形态
  工作区：所有能看到的区域
  暂存区：保存要形成历史版本的内容
  历史区：把暂存区的所有内容去形成历史版本

  将工作区的内容添加到暂存区： git add .
  将暂存区的内容形成历史版本： git commit -m '版本说明'
  查看历史版本 git log
  回退历史版本 git reset --hard 版本id

  3. git的忽略文件 .gitignore，放在这个文件里的名字git不会去管理

  
*/

function App() {
  return (
    <div className="App">
     this is app
    </div>
  );
}

export default App;
