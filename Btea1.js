var updateLog = {
    "newVersion":parseFloat(5.4.toFixed(1)),
    "newVersionlog":{
"5.4":"2024年11月20日 快搜DIY直接跳转风影和云盘君.简，修复追剧周表的bug",         
"5.3":"2024年11月17日 移库修改远程依赖",         
"5.2":"2024年7月12日 优化首页和片库动态刷新的bug",           
"5.1":"2024年7月11日 追剧周表获取网页星期排序，也可以长按菜单切换排序，默认周一开头",           
"5.0":"2024年7月10日 姗姗来迟，首页和片库更新了动态刷新界面元素，追剧周表长按菜单切换周日周一排序，默认周日开头,获取网站星期排序",           
"4.9":"2024年7月1日  优化Icon图片加载",          
"4.8":"2024年6月30日 优化部分Icon等图片加载，修复小bug",          
"4.7":"2024年6月21日 优化首页加载，修复小bug",              
"4.6":"2024年6月4日  通免支持嗅探阿里网盘，自动适配选集样式",      
"4.5":"2024年5月12日 通免支持嗅探夸克网盘，修复其他小bug ",      
"4.4":"2024年3月12日 修复搜索菜单顺搜报错bug，增添手动导入顺搜 ",      
"4.3":"2023年10月5日 二级选集更新了壹隅大佬超帅的分页选集样式，选集翻页阈值和每页数量可以在设置里调节，赶紧升级一波",           
"4.2":"2023年9月25日 🎑中秋节将至，模板迎来升级。菜单导航可以切换了(参考了聚影菜单设置，感谢帅√`人才大佬)；增加收藏页面，增加顺搜开关(开关设置了俩)；二级页面详情改用动态等等 预祝大家双节快乐🥮🎉",       
"4.1":"2023年8月31日 修复部分背景图片不显示的问题；增添B类自定义模板，提高兼容性；轮播增添标题；修复其他小问题。 ",      
"4.0":"2023年8月3日 模板轻量优化升级 加载速度和反应速度都变快了，请务必升级！速度如有提升请不吝点赞。 ",              
"3.9":"2023年7月8日 小程序也能直接打开最近小程序、收藏和书签啦 长按首页按钮等处就能打开它们 ",      
"3.8":"2023年7月6日 主页添加设置菜单，修复部分图片不显示问题，删除片库大分类的设置接口",       
"3.7":"2023年7月3日 封装设置页面代码，给添加了轮播长按操作，方便打开书签、收藏、以及最近使用过的小程序，修复小问题 ",     
"3.6":"2023年7月1日 美化设置菜单(仿照了随风大佬布局合理美观大方的设置页面)",        
"3.5":"2023年7月1日 长按网站轮播可以打开设置菜单",    
"3.4":"2023年7月1日 增加网站轮播板块, 感谢大佬 狗浩啊&Skins漂&α，记得到仓库升级小程序最新版",    
"3.3":"2023年6月16日 修复图标地址",    
"3.2":"2023年1月1日 2023年元旦快乐！本次增添了最新章节代码 感谢壹大佬给力出手，小程序需要升级最新版本",
"3.1":"2022年12月2日 增加一个二级快速搜索DIY小功能 可以在设置里解锁",       
"3.0":"2022年10月30日 修改点二级小bug",     
"2.9":"2022年10月16日 更新默认通免",   
"2.8":"2022年10月14日 在设置里添加模板示范以及版本日志",     
"2.7":"2022年10月14日 修改通免选择样式", 
"2.6":"2022年10月13日 增加小棉袄通免",
"2.5":"2022年8月23日 引入了道长验证码，稍微修改二级",
"2.4":"2022年8月22日 增加无图周表默认样式",
"2.3":"2022年8月21日 优化精简一级模板,主菜单可以按需增减",
"2.2":"2022年8月15日 启动自动检测升级",
"2.1":"2022年8月14日 增添检测升级按钮",
"2.0":"2022年8月12日 增加个性化设置,一级和二级的样式可改，还在道长通免的基础上添加道长封装的香免",
"1.0":"2022年07月28日 获得道长授权，模仿dr模板建档。道长 yyds！！！其次感谢壹大佬很多好用的代码。"
    }
};    
var version={
author:"九石",
 ver:"5.5",
 requireId:"https://gh-proxy.com/https://raw.githubusercontent.com/guo012577/hiker/refs/heads/main/Btea1.js",
 requirelId:"hiker://files/rules/91/Btea1.js",
 update:'2024/11/20 08:10',
 info:updateLog.newVersionlog,
 requirefile : "hiker://files/rules/dzHouse/Btea1_config.js"
};
let defaultBteaConfigs = {
    quickSearchConfigs: {
        mode: "scroll_button",
        order: []
    },
    nowVersion: `${version.ver}`  
}

putVar("Bt依赖",version.requireId);
putVar('Bt本地依赖',version.requirelId);
if (!fetch(version.requirefile)) {writeFile(version.requirefile, JSON.stringify(defaultBteaConfigs));}
putVar('Btea1_config',version.requirefile);
    //eval (fetch(getVar('Bt本地依赖')));
    //require (getVar('Bt依赖'))
    // 遵循“单一职责原则”，确保每个函数只做一件事，并且尽量保持简洁和清晰。同时，也要考虑到代码的性能和维护成本
    // 算法优化、减少不必要的计算或内存使用等方面才能获得性能上的改进
function LVersion() {
    
    require(getVar('Bt依赖'));
    const nowVersion =version.ver;
    const nowtime = Date.now();
    const oldtime = parseInt(getItem('VersionChecktime','0').replace('time',''));
    let update = version.update;let localDate = new Date(update);
            
    if (getMyVar('Btea-VersionCheck', '0') == '0' && nowtime > (oldtime+6*60*60*1000)) {

    let requireId = version.requireId;
    try {
        const webLib = fetch(version.requireId);
        const webVer = (function(webLib) {
                eval(webLib);
                return version;
            })(webLib);
        const webLog = (function(webLib) {
                eval(webLib);
                return updateLog;
            })(webLib);    
            }catch (e) {
            hideLoading();
            return 'toast://远程服务器通讯错误,本次检测升级失败\n'+e.message;
        }
 let webDate = new Date(webVer.update);
        if (webDate>localDate||webVer.ver > nowVersion) {
            //log('进入升级自检');
            hideLoading();
            let msg = '版本:'+nowVersion+'=>'+webVer.ver+'\n'+webLog.newVersionlog[eval(parseFloat(webVer.ver)).toFixed(1)]+'\n'+'立即升级?';  
  confirm({
                    title:'发现新版本，是否更新？', 
                    desc:'qq',
                    content:msg, 
                    confirm:`deleteCache();refreshPage();`, 
                    cancel:''
                })                    
  putMyVar('VersionCheck', '1');
  setItem('VersionChecktime',nowtime+"time");
  }else{
        putMyVar('Btea-Version', '-V'+nowVersion);
        //log('检测后未升级')
    }
}
};
function Bb(text) {
    var IconsNum = getItem("rmtitcol");
    if (IconsNum == 1 || IconsNum == 2 || IconsNum == 3) {
        return '<b>' + text + '</b>';
    } else {
        return '““””<b>' + text + '</b>';
    }
}

function redd(text) {
    var IconsNum = storage0.getItem("rmtitcol");
    if (IconsNum == 1 || IconsNum == 2 || IconsNum == 3) {
        return '<b><span style="color: #FA7298">' + text + '</span></b>';
    } else {
        return '““””<b><span style="color: #FA7298">' + text + '</span></b>';
    }
}
function red(text) {
    return '<b><span style="color: #FA7298">' + text + '</span></b>';
}

function color(text, color) {
    text = text.toString();
    if (text.startsWith('““””')) {
        text = text.replace('““””', '');
    }
    return '““””<font color="' + color + '">' + text + '</font>';
}

function htmlTag(tag, text) {
    text = text.toString();
    if (text.startsWith('““””')) {
        text = text.replace('““””', '');
    }
    return '““””<' + tag + '>' + text + '</' + tag + '>';
}

function small(text) {
    return htmlTag('small', text);
}

function right(text) {
    return '<span style="float:right">' + text + '</span>';
}

function blank() {
    return '\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t';
}

function wklist(id, _weeklist) {
    _weeklist = _weeklist.replace("#id", id);
    return _weeklist;
}

function isPic(str) {
    return /\.(gif|jpg|jpeg|png|GIF|JPG|PNG)$/.test(str);
}

function gbk编码(code) {
    return encodeStr(code, 'GBK');
}

function white(text) {
    return color(text, "#f0f0f4");
}

function addTb(html) { 
    return /<td>/.test(html) && /<\/td>/.test(html) && !/<table>/.test(html) ? ('<table>' + html + '</table>') : html;
}

var 取随机颜色 = function() {
    return '#' + ('00000' + (Math.random() * 0x1000000 << 0).toString(16)).substr(-6);
} 
function color2(text, color) {
    text += "";
    if (text.indexOf("““””") === 0) {
        text.replace("““””", "");
    }
    return "<font color='" + color + "'>" + text + "</font>";
}


function htmlTag2(tag, text) {
    //text += "";
    if (text.indexOf("““””") === 0) {
        text = text.replace("““””", "");
    }

    return "<" + tag + ">" + text + "</" + tag + ">";
}

function small2(text) {
    return htmlTag2("small", text);
}
//提取网址中的主页域名 
function getHomepageUrl(url) {
    // 检查输入是否为非空、非假、非正常的网址
    if (!url || typeof url !== 'string' || !/^http?:\/\//i.test(url)) {
        return ''; // 或者返回其他默认值，例如空字符串 ''
    }
    
    const protocol = url.startsWith("http://") ? "http://" : url.startsWith("https://") ? "https://" : "";
    const remainingUrl = url.slice(protocol.length);
    const slashIndex = remainingUrl.indexOf("/");
    
    if (slashIndex === -1) {
        return protocol + remainingUrl;
    } else {
        return protocol + remainingUrl.slice(0, slashIndex);
    }
}

function fixSemicolon(code) {
    // 使用正则表达式匹配分号
    var semicolonRegex = /;\s*$/;
    
    // 检查代码是否已经有分号
    if (semicolonRegex.test(code)) {
      return code; // 代码已经有分号，不需要修改
    } else {
      // 代码缺少分号，添加分号后返回
      return code + ';';
    }
  }
//加载Icon图片到本地  

 
//感谢壹隅大佬翻页模式代码  
function funcLoadpage(d, obj) {
    obj = obj || JSON.parse(readFile("Object.json", 0));
    let col_type = obj.col_type; //二级选集样式
    let tab = obj.tab; // 线路数组
    //log('tab：'+tab)
    let All_Lists = Array.isArray(obj.list) ? obj.list : [] // 选集列表完整数据,请确保是强制正序的
    //log('All_Lists：'+All_Lists)
    let 每页数量 = obj.size; // 分页的每页数量        
    let 翻页阀值 = obj.over; // 分页的翻页阀值，超过多少才显示翻页   
    //log("当前线路数: "+getMyVar("tabnum", "0"));
    let tab_Lists = All_Lists[parseInt(getMyVar("tabnum", "0"))];
    /*
    if (tab_Lists.length > 1) {
        tab_Lists = force_order(tab_Lists);
    }*/
    //log(tab_Lists)
    let list_cnt = tab_Lists.length;
    let 最大页数 = Math.ceil(list_cnt / 每页数量);
    putMyVar("最大页数", 最大页数);
    putMyVar("每页数量", 每页数量);
    let nowPage = parseInt(getMyVar('选集翻页', '1')) || 1; //当前页数
    if (nowPage > 最大页数) { //防止切换线路导致页数数组越界
        nowPage = 最大页数;
        putMyVar('选集翻页', '' + nowPage);
    }
    //log("当前页数:"+getMyVar('选集翻页', '1'))
    let showList, showList_cnt;
    if (list_cnt > 翻页阀值 && getMyVar('选集显示', '分页') === '分页') {
        let maxNum = 每页数量 * nowPage; //第一页的话,最大显示20*1集,第2页41-80集       
        showList = tab_Lists.slice(((nowPage - 1) * 每页数量), maxNum);
        showList_cnt = showList.length
    } else {
        showList_cnt = tab_Lists.length;
    }

    //log("showList_cnt:"+showList_cnt)
    putMyVar("showList_cnt", showList_cnt);
    putMyVar("list_cnt", list_cnt);
    //线路
    var funcTab = function(tabs, tab_type) {
        //tabs为线路数组，需要处理好后传入, eg: ["线路1"]
        if(!tab_type){
            tab_type = config.tab样式?config.tab样式:(tabs.length > 10 ? "text_5" : "scroll_button");
        }
        let d = [];
        tabs.forEach((Tabname, i) => {
            d.push({
                title: getMyVar("tabnum", "0") == i ? getHead(Tabname) : Tabname,
                url: $("#noLoading##noHistory#").lazyRule((tabs, getHead, i, funcLoadpage) => {
                    if (getMyVar("tabnum", "0") != i) {
                        updateItem("tabid" + getMyVar("tabnum", "0"), {
                            title: tabs[parseInt(getMyVar("tabnum", "0"))],
                        });
                        updateItem("tabid" + i, {
                            title: getHead(tabs[i]),
                        });
                        putMyVar("tabnum", i);

                        //log("点击:"+getMyVar("tabnum"));    
                        let d = []
                        funcLoadpage(d)
                    }
                    //return 'toast://切换成功!'
                    return "hiker://empty";
                }, tabs, getHead, i, funcLoadpage),
                col_type: tab_type,
                extra: {
                    id: "tabid" + i
                },
            });
        });
let showcol = config.tab样式?config.tab样式: "scroll_button";  
let settings = {
            title: '⚙️设置',
            col_type: showcol||'scroll_button',
            url: $().rule((color, htmlTag, blank) => {
            
            require(getVar('Bt依赖'));
             setting();
            }, color, htmlTag, blank)
        } 
d.push(settings);        
        d.push({
            col_type: "line",
            extra: {
                id: 'tab_Seps' // 给翻页组件做id用
            }
        });
        return d
    }
    //翻页按钮（状态）
    function pageState() {
        let showCol = 'avatar';
        let showTitle = color('翻页模式  本页:\t', '#585858') + color(getMyVar("showList_cnt"), '#098AC1') + color('\t集, 共计:\t', '#585858') + color(getMyVar("list_cnt"), '#098AC1') + color('\t集\t\t第:\t', '#585858') + color('$page' + '\t/\t' + getMyVar("最大页数"), '#098AC1') + color('\t页', '#585858');
        showTitle = small(showTitle);
        showTitle = showTitle.replace('$page', getMyVar('选集翻页', '1')).replace(/““””/g, '');
        let shutTitle = color('翻页模式已关闭,点击启用', '#585858');
        shutTitle = small(shutTitle).replace(/““””/g, '');
        shutTitle = shutTitle.replace(/““””/g, '');
        let showPic = $.getImage('http://123.56.105.145/tubiao/messy/55.svg');
        let shutPic = $.getImage('http://123.56.105.145/tubiao/messy/63.svg');
        let pageTitle = '';
        let pagePic = '';
        if (getMyVar('选集显示', '分页') === '分页') {
            pageTitle = showTitle;
            pagePic = showPic;
        } else {
            pageTitle = shutTitle;
            pagePic = shutPic;
        }
        let d = [];
        d.push({
            title: pageTitle,
            col_type: showCol,
            pic_url: pagePic,
            url: $('确认切换分页显示状态?').confirm((showTitle, showPic, shutTitle, shutPic, funcLoadpage) => {
                let nextMode = getMyVar('选集显示', '分页') === '分页' ? '全部' : '分页';
                let pageTitle, pagePic;
                if (nextMode === '分页') {
                    pageTitle = showTitle;
                    pagePic = showPic;
                } else {
                    pageTitle = shutTitle;
                    pagePic = shutPic;
                }
                updateItem('pageState', {
                    title: pageTitle,
                    pic_url: pagePic
                });
                putMyVar('选集显示', nextMode);
                let d = [];
                funcLoadpage(d);
                return 'hiker://empty'
            }, showTitle, showPic, shutTitle, shutPic, funcLoadpage),
            extra: {
                id: 'pageState',
                cls: 'state_cls'
            }
        });
        d.push({
            col_type: "line",
            extra: {
                id: 'state_Spes', // 组件做id用
                cls: 'state_cls'
            }
        });
        return d
    };
    //顺序
    function funcOrder(tabs) {
        tabs = tabs || [''];
        let order_type = "text_icon";
        let up_icon = $.getImage("http://123.56.105.145/tubiao/messy/147.svg");
        let down_icon = $.getImage("http://123.56.105.145/tubiao/messy/151.svg");        
        let title = '<small>'+color("$now_tab: 选集列表共 ", "#098AC1") + color(getMyVar("list_cnt"), "#d96715") + color(" 集", "#098AC1")+'</small>';
        let title2 = title.replace('$now_tab', tabs[getMyVar("tabnum", "0")]);
        let d = [];
        d.push({
            title: title2.replace(/““””/g, ""),     
            pic_url: getMyVar("顺序", "正序") === "逆序" ? up_icon : down_icon,     
            col_type: order_type,
            url: $("#noLoading#").lazyRule((up_icon, down_icon, funcLoadpage) => {

                if (getMyVar('顺序', '正序') === '逆序') {
                    putMyVar('顺序', '正序');
                } else {
                    putMyVar('顺序', '逆序');
                }
                let orderNow = getMyVar('顺序', '正序');                
                updateItem('orderid', {
                    pic_url: orderNow === "逆序" ? up_icon : down_icon
                });
                //log("点击顺序"+orderNow)
                if (getMyVar("list_cnt") > 1) {
                    let d = []
                    funcLoadpage(d)
                }
                return 'toast://已切换顺序为:' + orderNow
                //return "hiker://empty";
            }, up_icon, down_icon, funcLoadpage),
            extra: {
                id: "orderid",
                cls: 'order_cls',
                lineVisible: false
            },
        });
        d.push({
            col_type: "blank_block",
            extra: {
                id: 'order_Spes', // 给组件做id用
                cls: 'order_cls'
            }
        });
        return d
    };
    //log("当前顺序为:. "+getMyVar('顺序', '正序'))
    let 分页数组 = [];
    for (var i = 1; i <= 最大页数; i++) {
        var total1 = parseInt((i - 1) * 每页数量);
        var total2 = parseInt(i * 每页数量);
        //log("分页数组生成页码: "+getMyVar('选集翻页', '1'));
        if (i == getMyVar('选集翻页', '1')) {
            total1 = '🔻' + total1
        }
        //log(total1)
        if (i == parseInt(最大页数)) {
            total2 = list_cnt;
        }
        分页数组.push(total1 + '-' + total2)
    };
    //log(分页数组)
    var 顶部按钮 = function() {
        let topB = [];
        let 最大页数 = getMyVar("最大页数");
        let 每页数量 = getMyVar("每页数量");
        //log("最大页数: " + 最大页数)
        //log("当前页数:" + getMyVar('选集翻页', '1'))

        topB.push({
            title: '📑',
            col_type: 'scroll_button',
            url: 'hiker://empty',
            extra: {
                id: '占位符',
                cls: 'topPage'
            }
        });
        分页数组.forEach((item, i) => {
            if (/🔻/.test(item)) {
                item = item.replace('🔻', '');
            }
            topB.push({
                title: (parseInt(getMyVar('选集翻页', '1')) - 1) == i ? getHead(item) : item,
                url: $("#noLoading##noHistory#").lazyRule((getHead, getbtnsColor, 分页数组, i, funcLoadpage) => {
                    if ((parseInt(getMyVar('选集翻页', '1')) - 1) != i) {
                        updateItem("topB" + (parseInt(getMyVar('选集翻页', '1')) - 1), {
                            title: 分页数组[(parseInt(getMyVar('选集翻页', '1')) - 1)].replace('🔻', ''),
                        });
                        updateItem("topB" + i, {
                            title: getHead(分页数组[i]).replace('🔻', ''),
                        });
                        putMyVar("选集翻页", (i + 1));
                        updateItem("底分页1", {
                            title: getbtnsColor(getMyVar('选集翻页', '1') + ' / ' + getMyVar("最大页数")),
                        });
                        //log("点击选集翻页数: " + getMyVar('选集翻页', '1'))
                        //log(typeof(funcLoadpage))
                        deleteItemByCls('playList');
                        let d = [];
                        funcLoadpage(d);
                    }
                    //return 'toast://切换成功!'
                    return "hiker://empty";
                }, getHead, getbtnsColor, 分页数组, i, funcLoadpage),
                col_type: "scroll_button",
                extra: {
                    id: 'topB' + i,
                    cls: 'topPage'
                }
            });
        })
        topB.push({
            col_type: "line",
            extra: {
                id: 'top_Spes', // 给翻页组件做id用
                cls: 'topPage'
            }
        });
        return topB
    };

    var 底部按钮 = function() {
        let btns = [];
        let 最大页数 = getMyVar("最大页数");
        let 每页数量 = getMyVar("每页数量");
        let list_cnt = getMyVar("list_cnt");
        btns.push({
            title: getbtnsColor(getMyVar('选集翻页', '1') + ' / ' + 最大页数),
            col_type: "text_center_1",
            url: $(分页数组, 3, '分页范围选择').select((getHead, getbtnsColor, 分页数组, 最大页数, 每页数量, funcLoadpage) => {
                //log("input:" + input)
                let to2 = input.split('-')[1];
                let pageNum = Math.ceil(parseInt(to2) / 每页数量);
                if (getMyVar('选集翻页', '1') != pageNum) {
                    //log("范围选择翻页数:" + getMyVar("选集翻页", "1"))
                    putMyVar("选集翻页", pageNum);
                    updateItem("topB" + (parseInt(getMyVar('选集翻页', '1')) - 1), {
                        title: 分页数组[(parseInt(getMyVar('选集翻页', '1')) - 1)].replace('🔻', ''),
                    });
                    updateItem("topB" + parseInt(pageNum), {
                        title: getHead(分页数组[pageNum]).replace('🔻', ''),
                    });
                    updateItem("底分页1", {
                        title: getbtnsColor(pageNum + ' / ' + 最大页数),
                    });
                    let d = [];
                    funcLoadpage(d)
                }
                return 'hiker://empty'
            }, getHead, getbtnsColor, 分页数组, 最大页数, 每页数量, funcLoadpage),
            extra: {
                id: '底分页1',
                cls: 'footPage',
                lineVisible: false
            }
        });
        btns.push({
            title: '✈️跳集',
            col_type: "text_5",
            url: $(list_cnt, '请输入要跳转到的集数').input((max, 每页数量, funcLoadpage) => {
                if (isNaN(parseInt(input))) {
                    return 'toast://输入有误,请输入一个1~' + max + '的数字'
                }
                let toNum = parseInt(input);
                if (toNum < 1 || toNum > max) {
                    return 'toast://输入有误,请输入一个1~' + max + '的数字'
                }
                let nowPage = parseInt(getMyVar('选集翻页', '1')) || 1; //当前页数
                let toPage = Math.ceil(toNum / 每页数量);
                if (nowPage == toPage) {
                    return 'toast://本页就是列表元素所在页!';
                }
                putMyVar('选集翻页', '' + toPage);
                let d = [];
                funcLoadpage(d);
                return 'toast://已跳到列表元素第' + toNum + '个所在页码:' + toPage
            }, list_cnt, 每页数量, funcLoadpage),
            extra: {
                cls: 'footPage',
            }
        });
        btns.push({
            title: '🔝跳页',
            col_type: "text_5",
            url: $(1, '请输入要跳转到的页数').input((最大页数, 每页数量, funcLoadpage) => {
                if (isNaN(parseInt(input))) {
                    return 'toast://输入有误,请输入一个1~' + 最大页数 + '的数字'
                }
                let toPage = parseInt(input);
                if (toPage < 1 || toPage > 最大页数) {
                    return 'toast://输入有误,请输入一个1~' + 最大页数 + '的数字'
                }
                let nowPage = parseInt(getMyVar('选集翻页', '1')) || 1; //当前页数
                if (nowPage == toPage) {
                    return 'toast://本页就是第' + toPage + '页';
                }
                putMyVar('选集翻页', '' + toPage);
                let d = [];
                funcLoadpage(d);
                return 'toast://已跳到第' + toPage + '页'
            }, 最大页数, 每页数量, funcLoadpage),
            extra: {
                cls: 'footPage',
            }
        });
        btns.push({
            title: '⏮️上页',
            col_type: "text_5",
            url: $('#noLoading#').lazyRule((每页数量, funcLoadpage) => {
                let nowPage = parseInt(getMyVar('选集翻页', '1')) || 1;
                let toPage = nowPage - 1;
                if (toPage > 0) {
                    putMyVar('选集翻页', '' + toPage);
                    let d = [];
                    funcLoadpage(d);
                    return 'hiker://empty'
                } else {
                    return 'toast://已经没有上一页了!'
                }
            }, 每页数量, funcLoadpage),
            extra: {
                cls: 'footPage',
            }
        });
        btns.push({
            title: '⏭️下页',
            col_type: "text_5",
            url: $('#noLoading#').lazyRule((最大页数, 每页数量, funcLoadpage) => {
                let nowPage = parseInt(getMyVar('选集翻页', '1')) || 1;
                let toPage = nowPage + 1;
                if (toPage > 最大页数) {
                    return 'toast://已经没有下一页了!'
                }
                putMyVar('选集翻页', '' + toPage);
                let d = [];
                funcLoadpage(d);
                return 'hiker://empty'
            }, 最大页数, 每页数量, funcLoadpage),
            extra: {
                cls: 'footPage',
            }
        });
        btns.push({
            title: '🔚尾页',
            col_type: "text_5",
            url: $('#noLoading#').lazyRule((最大页数, 每页数量, funcLoadpage) => {
                let toPage = 最大页数;
                let nowPage = parseInt(getMyVar('选集翻页', '1')) || 1; //当前页数
                if (nowPage == toPage) {
                    return 'toast://已经是最后一页啦!';
                }
                putMyVar('选集翻页', '' + toPage);
                let d = [];
                funcLoadpage(d);
                return 'toast://已跳转到第' + 最大页数 + '页'
            }, 最大页数, 每页数量, funcLoadpage),
            extra: {
                cls: 'footPage',
            }
        });
		for (var b = 0; b < 5; b++) {
        btns.push({
              col_type: 'big_blank_block',
			extra: {
                cls: 'footPage',
            }
              })
                                    }
        btns.push({
              title: '‘‘’’<small><font color=#20b2aa>数据资源收集于网络，海阔不提供任何资源！</font></small>',
              desc: '‘‘’’<small><font color=#ff7f50>本规则仅限学习与交流，请导入后24小时内删除，请勿传播！</font></small>',
              url: 'hiker://empty',
              col_type: 'text_center_1',
              extra: {
                   lineVisible: false,
				
                  cls: 'footPage',
   
                     }
               });
		btns.push({
               title: '<br>',
               col_type: 'rich_text',
			extra: {
                cls: 'footPage',
            }
               });
		
        return btns
    }
    let seps = [];
    seps.push({
        col_type: "line",
        extra: {
            id: 'line_Spes', // 给翻页组件做id用
            cls: 'playList'
        }
    })
    //线路
let showcol = config.tab样式?config.tab样式:(tab.length > 10 ? "text_5" : "scroll_button");     
    Array.prototype.push.apply(d, funcTab(tab, showcol));
    let order_btns = funcOrder(tab);
    if (list_cnt > obj.size && getMyVar('选集显示', '分页') == '分页') {
        if (getMyVar('顺序', '正序') === '逆序') {
            showList = showList.reverse();
        }
        showList = showList.concat(seps);
        let state_btns = pageState();
        let top_btns = 顶部按钮();
        let foot_btns = 底部按钮();
        if (getMyVar('初始化', 'start') == 'start') {
            //log('数据初始化中')
            //开关                
            addItemAfter("tab_Seps", state_btns);
            Array.prototype.push.apply(d, state_btns);

            //排序            
            addItemAfter("state_Spes", order_btns);
            Array.prototype.push.apply(d, order_btns);

            putMyVar("初始化", "end");
        } else {
            //log(findItem("pageState"))
            //log(state_btns[0])
            if (getMyVar("翻页状态", "开启") == "关闭") {
                deleteItemByCls('state_cls');
                addItemAfter("tab_Seps", state_btns);
                Array.prototype.push.apply(d, state_btns);
                putMyVar("翻页状态", "开启");
            } else {
                updateItem("pageState", state_btns[0]);
            }
            updateItem("orderid", order_btns[0]);
        }

        //顶部按钮   
        deleteItemByCls('topPage');
        addItemAfter("order_Spes", top_btns);
        Array.prototype.push.apply(d, top_btns);

        //线路列表        
        deleteItemByCls('playList');
        addItemAfter("top_Spes", showList);
        Array.prototype.push.apply(d, showList);

        //底部按钮   
        deleteItemByCls('footPage');
        addItemAfter("line_Spes", foot_btns);
        Array.prototype.push.apply(d, foot_btns);

        return d
    } else if (list_cnt > obj.size && getMyVar('选集显示', '分页') == '全部') {
        if (getMyVar('顺序', '正序') === '逆序') {
            tab_Lists = tab_Lists.reverse();
        }
        let state_btns = pageState();
        if (getMyVar("翻页状态", "开启") == "关闭") {
            deleteItemByCls('state_cls');
            addItemAfter("tab_Seps", state_btns);
            Array.prototype.push.apply(d, state_btns);
            putMyVar("翻页状态", "开启");
        } else {

            updateItem("pageState", state_btns[0]);
        }

        Array.prototype.push.apply(d, pageState());
        //排序
        updateItem("orderid", order_btns[0]);
        deleteItemByCls('topPage');
        deleteItemByCls('playList');
        deleteItemByCls('footPage');
        addItemAfter("orderid", tab_Lists);
        Array.prototype.push.apply(d, tab_Lists);
        return d
    } else {
        if (getMyVar('顺序', '正序') === '逆序') {
            tab_Lists = tab_Lists.reverse();
        }
        //log("翻页模式已关闭，当前线路列表数量不足以开启翻页状态!")
        if (getMyVar('初始化', 'start') == 'start') {
            //log('数据初始化中')

            //排序            
            addItemAfter("tab_Seps", order_btns);
            Array.prototype.push.apply(d, order_btns);
            addItemAfter("orderid", tab_Lists);
            Array.prototype.push.apply(d, tab_Lists);
            putMyVar("初始化", "end");
        } else {
            deleteItemByCls('state_cls');
            putMyVar("翻页状态", "关闭");
            //log(getMyVar("翻页状态", "开启"))
            //排序        
            updateItem("orderid", order_btns[0]);
            deleteItemByCls('topPage');
            deleteItemByCls('footPage');
            deleteItemByCls('playList');
            addItemAfter("orderid", tab_Lists);
            Array.prototype.push.apply(d, tab_Lists);
        }
        return d
    }
    
    //公共方法
    function color(text, color) {
        text += "";
        if (text.indexOf("““””") === 0) {
            text.replace("““””", "");
        }
        return "““””<font color='" + color + "'>" + text + "</font>";
    }

    function htmlTag(tag, text) {
        text += "";
        if (text.indexOf("““””") === 0) {
            text.replace("““””", "");
        }
        return "““””" + "<" + tag + ">" + text + "</" + tag + ">";
    }

    function small(text) {
        return htmlTag("small", text);
    }

    function right(text) {
        return '<span style="float:right">' + text + "</span>";
    }

    function blank() {
        return "\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t";
    }

    function getHead(title) {
        return '‘‘’’<strong><font color="#f13b66a">' + title + '</front></strong>';
    }

    function getbtnsColor(text) {
        return "““”” <small><small><font color='grey'>" + text + "</font> </small></small>";
    }
    var ChineseMap = {
        "零": 0,
        "一": 1,
        "壹": 1,
        "二": 2,
        "贰": 2,
        "两": 2,
        "三": 3,
        "叁": 3,
        "四": 4,
        "肆": 4,
        "五": 5,
        "伍": 5,
        "六": 6,
        "陆": 6,
        "七": 7,
        "柒": 7,
        "八": 8,
        "捌": 8,
        "九": 9,
        "玖": 9,
        "十": 10,
        "拾": 10,
        "百": 100,
        "佰": 100,
        "千": 1000,
        "仟": 1000,
        "万": 10000,
        "十万": 100000,
        "百万": 1000000,
        "千万": 10000000,
        "亿": 100000000
    };

    function ChineseToNumber(chinese_number) { //中文转数字
        let len = chinese_number.length;
        if (len === 0) return -1;
        if (len === 1) return (ChineseMap[chinese_number] <= 10) ? ChineseMap[chinese_number] : -1;
        let summary = 0;
        if (ChineseMap[chinese_number[0]] === 10) {
            chinese_number = "一" + chinese_number;
            len++;
        }
        if (len >= 3 && ChineseMap[chinese_number[len - 1]] < 10) {
            let last_second_num = ChineseMap[chinese_number[len - 2]];
            if (last_second_num === 100 || last_second_num === 1000 || last_second_num === 10000 || last_second_num === 100000000) {
                for (let key in ChineseMap) {
                    if (ChineseMap[key] === last_second_num / 10) {
                        chinese_number += key;
                        len += key.length;
                        break;
                    }
                }
            }
        }
        if (chinese_number.match(/亿/g) && chinese_number.match(/亿/g).length > 1) return -1;
        let splited = chinese_number.split("亿");
        if (splited.length === 2) {
            let rest = splited[1] === "" ? 0 : ChineseToNumber(splited[1]);
            return summary + ChineseToNumber(splited[0]) * 100000000 + rest;
        }
        splited = chinese_number.split("万");
        if (splited.length === 2) {
            let rest = splited[1] === "" ? 0 : ChineseToNumber(splited[1]);
            return summary + ChineseToNumber(splited[0]) * 10000 + rest;
        }
        let i = 0;
        while (i < len) {
            let first_char_num = ChineseMap[chinese_number[i]];
            let second_char_num = ChineseMap[chinese_number[i + 1]];
            if (second_char_num > 9)
                summary += first_char_num * second_char_num;
            i++;
            if (i === len)
                summary += first_char_num <= 9 ? first_char_num : 0;
        }
        return summary;
    };

    function force_order(list, fn) {
        //强制正序
        fn = fn || function(list) { //默认为视界的列表
            return list.map(x => x.title)
        };
        let start = Math.floor(list.length / 2); // 0
        let end = Math.min(list.length - 1, start + 1); // list.slice(-1)[0]
        let listFn = fn(list);
        let first = listFn[start];
        let second = listFn[end];
        try {
            if (first.match(/(\d+)/) && second.match(/(\d+)/)) { //数字章节的
                if (parseInt(first.match(/(\d+)/)[0]) > parseInt(second.match(/(\d+)/)[0])) {
                    list.reverse()
                }
            } else { // 中文转换
                if (ChineseToNumber(first) > ChineseToNumber(second)) {
                    list.reverse()
                }
            }
        } catch (e) {}
        return list
    };
}
//感谢壹隅大佬翻页模式代码  
function 初始化(d, obj) {
    function 储存足迹(MY_URL, size, MY_PARAMS) {
        size = size || parseInt(getItem('每页数量', '20')); //每页数量
        MY_URL = MY_URL.replace('hiker://empty##', '');
        let footHistory = JSON.parse(readFile('footHistory.json', 0) || '[]');
        let footIdex = footHistory.findIndex(x => x.url === MY_URL);
        let foot_Item = {
            url: MY_URL,
            page: parseInt(getMyVar('选集翻页', '1')),
            size: size
        };
        if (MY_PARAMS.title) {
            Object.assign(foot_Item, {
                title: MY_PARAMS.title
            });
        }
        if (footIdex > -1) {
            footHistory[footIdex] = foot_Item;
        } else {
            footHistory.push(foot_Item);
        }
        saveFile('footHistory.json', JSON.stringify(footHistory), 0);
        //log('已储存足迹:' + JSON.stringify(foot_Item));
    };

    function 加载足迹(MY_URL, size) {
        //log("正在加载足迹");
        size = size || parseInt(getItem('每页数量', '20')); //每页数量
        MY_URL = MY_URL.replace('hiker://empty##', '');
        //log("进行足迹处理")
        let footHistory = JSON.parse(readFile('footHistory.json', 0) || '[]');
        //log(footHistory)
        let footItem = footHistory.find(x => x.url === MY_URL);
        //log("find:"+JSON.stringify(footItem))
        let page = footItem && footItem.page ? footItem.page + '' : '1';
        //log("加载足迹:" + page);
        if (footItem && footItem.page && footItem.size !== size) {
            page = (footItem.page * footItem.size) / size;
            page = Math.ceil(page) + '';
            //log(`${footItem.title||''}足迹已加载,正确页数:` + page);
        }
        putMyVar('选集翻页', page);
    };

    // 选集列表必须处理完后 storage0.putMyVar('showList') 或者 saveFile('showList.json',JSON.stringify(list),0)
    let def_obj = {
        list: [], //必传
        tab: [], //必传         
        size: parseInt(getItem('每页数量', '20')), //每页数量
        over: parseInt(getItem('翻页阀值', '20')), //翻页阀值，超过多少才显示翻页组件
        col_type: getItem('按钮样式', 'text_5') || MY_RULE.col_type //二级选集样式
    }
    //log(def_obj)
    obj = obj || {};
    // 这段代码用于将一个名为obj的对象与另一个名为def_obj的对象合并
    obj = Object.assign(def_obj, obj);
    saveFile("Object.json", JSON.stringify(obj), 0);
    //log(tab_Lists)  

    let 每页数量 = obj.size; // 分页的每页数量        
    加载足迹(MY_URL, 每页数量);
    putMyVar("初始化", "start");
    addListener('onClose', $.toString((储存足迹, MY_URL, 每页数量, MY_PARAMS) => {
        储存足迹(MY_URL, 每页数量, MY_PARAMS);
        clearMyVar("初始化");
        clearMyVar("顺序");
        clearMyVar("tabnum");
        clearMyVar("选集翻页");
        clearMyVar("翻页状态");
        deleteFile("Object.json");
    }, 储存足迹, MY_URL, 每页数量, MY_PARAMS || {}));
    return funcLoadpage(d, obj)
}  
evalPrivateJS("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");
$.extend(setfunc);    
    
var 一级 = {
    A: function(首页,片库,热榜,更新,搜索) {
        addListener("onClose", $.toString(() => {
            clearMyVar("navtitle");
            clearMyVar("zd1.group");
            clearMyVar("zd2.group");
            clearMyVar("zd3.group");
            clearMyVar("ws.group");
            clearMyVar("weeknum");    

        }))
        addListener('onRefresh', $.toString(()=>{
            clearMyVar("navtitle");
            clearMyVar("zd1.group");
            clearMyVar("zd2.group");
            clearMyVar("zd3.group");
            clearMyVar("ws.group");
            clearMyVar("weeknum");

        }))        

    首页 = 首页 || false;
    片库 = 片库 || false;
    热榜 = 热榜 || false;
    更新 = 更新 || false;
    搜索 = 搜索 || false;
    //var mtitle = [首页, 片库, 热榜, 更新, 搜索].filter(item => item !== false && item !== undefined && item !== '');
    typeof 首页 !== 'undefined' && 首页 !== false ? (setItem('syid', 'on'),setItem('MY_HOME',getHomepageUrl(首页))) : setItem('syid', 'off') ;
    typeof 片库 !== 'undefined' && 片库 !== false ? (setItem('pkid', 'on')) : setItem('pkid', 'off');
    typeof 热榜 !== 'undefined' && 热榜 !== false ? (setItem('rbid', 'on')) : setItem('rbid', 'off');
    typeof 更新 !== 'undefined' && 更新 !== false ? (setItem('gxid', 'on')) : setItem('gxid', 'off');
    typeof 搜索 !== 'undefined' && 搜索 !== false ? setItem('ssid', 'on') : setItem('ssid', 'off');
    var IconsNum = parseInt(getItem("mytitcol"));
    var settingIcon = getItem('设置','on');
    var collectionIcon = getItem('收藏','on');
    //var 设置 = settingIcon !== 'off' ? '设置' : '';
    //var 收藏 = settingIcon !== 'off' ? '收藏' : '';
    var SYIcon=$.getImage("http://123.56.105.145/tubiao/more/47.png");
    var PKIcon=$.getImage("https://gitee.com/bteahk/bteahiker/raw/master/pk.png");
    var RBIcon=$.getImage("http://123.56.105.145/tubiao/more/74.png");
    var GXIcon=$.getImage("http://123.56.105.145/tubiao/more/157.png");
    var SSIcon=$.getImage("http://123.56.105.145/tubiao/more/168.png");
    var SCIcon=$.getImage("https://gh-proxy.com/https://raw.githubusercontent.com/ls125781003/tubiao/main/more/129.png");
    var SZIcon=$.getImage("http://123.56.105.145/tubiao/more/292.png");
    var LSIcon=$.getImage("http://123.56.105.145/tubiao/more/200.png");
    var ZJIcon=$.getImage("http://123.56.105.145/tubiao/more/326.png");
    var menuIcons = { 
        "首页": 首页 ? { img: SYIcon, url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '首页'); clearMyVar("ws.group");clearMyVar("zd1.group");clearMyVar("zd2.group");clearMyVar("zd3.group");updateItem("navtitle", { title: '首页' }); refreshPage(false); return "hiker://empty"; }), } : '',
        "片库": 片库 ? { img: PKIcon, url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '片库'); updateItem("navtitle", { title: '片库' }); refreshPage(false); return "hiker://empty"; }), } : '',
        "热榜": 热榜 ? { img:RBIcon , url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '热榜'); updateItem("navtitle", { title: '热榜' }); refreshPage(false); return "hiker://empty"; }), } : '',
        "更新": 更新 ? { img: GXIcon, url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '更新'); updateItem("navtitle", { title: '更新' }); refreshPage(false); return "hiker://empty"; }), } : '',
        "搜索": 搜索 ? { img: SSIcon, url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '搜索'); updateItem("navtitle", { title: '搜索' }); refreshPage(false); return "hiker://empty"; }), } : '',
        "收藏": { img: SCIcon, url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '收藏'); updateItem("navtitle", { title: '搜索' }); refreshPage(false); return "hiker://empty"; }), },
        "设置": { img: SZIcon, url: $("#noLoading#").lazyRule(() => { storage0.setItem("navtitle", '设置'); updateItem("navtitle", { title: '设置' }); refreshPage(false); return "hiker://empty"; }), },
        "历史": { img: LSIcon, url: "hiker://history?rule=" + MY_RULE.title },
        "最近": { img: ZJIcon, url:$('#noLoading#').lazyRule(() => {  let rules = getLastRules(20); let sel_rules = rules.map(it => it.title); return $(sel_rules, 2, '请选一个最近使用的小程序').select(() => { return "hiker://home@" + input })  }), } 
      };
      menuIcons = Object.keys(menuIcons) .filter(function(key) { return menuIcons[key] !== ''; }) .reduce(function(obj, key) { obj[key] = menuIcons[key]; return obj; }, {});  
      var menuNames = [];
for (var key in menuIcons) {
    if (menuIcons.hasOwnProperty(key)) {
        menuNames.push(key);
    }
}
setItem('myNavtitle', JSON.stringify(menuNames));
// log('menuNames'+menuNames)


      typeof storage0.getItem('menuIcons1') === 'object' ? setItem('menuIcons1', storage0.getItem('menuIcons1').name) : null;
      typeof storage0.getItem('menuIcons2') === 'object' ? setItem('menuIcons2', storage0.getItem('menuIcons2').name) : null;
      typeof storage0.getItem('menuIcons3') === 'object' ? setItem('menuIcons3', storage0.getItem('menuIcons3').name) : null;
      typeof storage0.getItem('menuIcons4') === 'object' ? setItem('menuIcons4', storage0.getItem('menuIcons4').name) : null;
      typeof storage0.getItem('menuIcons5') === 'object' ? setItem('menuIcons5', storage0.getItem('menuIcons5').name) : null;
    
    let mnIcons1 = getItem('menuIcons1',"首页");
    let mnIcons2 = getItem('menuIcons2',"片库");
    let mnIcons3 = getItem('menuIcons3',getItem('rbid')=="on"?"热榜":getItem('ssid')=="on"? "搜索" : "历史");
    let mnIcons4 = getItem('menuIcons4',getItem('gxid')=="on" ? "更新":"收藏");
    let mnIcons5 = getItem('menuIcons5',"设置");
    var menuguide=JSON.stringify([mnIcons1,mnIcons2,mnIcons3,mnIcons4,mnIcons5]);
    var selnav=storage0.getItem("navtitle","首页");
    let HomemenuNav = [
      {
          title: selnav==mnIcons1? redd(selnav) :Bb(mnIcons1),
          url: menuIcons[mnIcons1].url,
          img: menuIcons[mnIcons1].img,
          col_type: 'icon_5'
          
      },
      {
          title:selnav==mnIcons2? redd(selnav) :Bb(mnIcons2),
          url: menuIcons[mnIcons2].url,
          img: menuIcons[mnIcons2].img,
          col_type: 'icon_5'
      },
      {
          title: selnav==mnIcons3? redd(selnav) :Bb(mnIcons3),
          url: menuIcons[mnIcons3].url,
          img: menuIcons[mnIcons3].img,
          col_type: 'icon_5'
      },
      {
          title: selnav==mnIcons4? redd(selnav) :Bb(mnIcons4),
          url: menuIcons[mnIcons4].url,
          img: menuIcons[mnIcons4].img,
          col_type: 'icon_5'
      },
      {
          title: selnav==mnIcons5? redd(selnav) :Bb(mnIcons5),
          url: menuIcons[mnIcons5].url,
          img: menuIcons[mnIcons5].img,
          col_type: 'icon_5',
          extra: {
            longClick: [{
                        title: '⚙️设置', js: $.toString(() => {
                        return $().rule(() => {
                        let d=[]; 
                        require(getVar('Bt依赖'));
                        setting();
                        setResult(d);                   
                        })
                        })
                        },{
              title: "🔄重置",
              js: $.toString(() => {
                  clearItem('menuIcons1');
                  clearItem('menuIcons2');
                  clearItem('menuIcons3');
                  clearItem('menuIcons4');
                  clearItem('menuIcons5');
                  refreshPage(false);
                  return "toast://已重置"
              })
          }]
          }
        }
    ]
    var t = typeof(parStr) !== 'undefined' ? parStr.split(";") : [];
    typeof parStr !== 'undefined' && parStr !== false ? (putVar('t0', parStr.split(";")[0]),putVar('t1', parStr.split(";")[1]), putVar('t2', parStr.split(";")[2]),putVar('t3', parStr.split(";")[3]),putVar('t4', parStr.split(";")[4])) : null;
    var w = typeof(week) !== 'undefined' ? week.split(";") : [];
    typeof week !== 'undefined' && week !== false ? (putVar('w0', week.split(";")[0]),putVar('w1', week.split(";")[1]), putVar('w2', week.split(";")[2]),putVar('w3', week.split(";")[3])) : null;
    var lb = typeof(轮播) !== 'undefined' ? 轮播.split(";") : [];
    typeof 轮播 !== 'undefined' && 轮播 !== false ? (putVar('lb0', 轮播.split(";")[0]),putVar('lb1', 轮播.split(";")[1]), putVar('lb2', 轮播.split(";")[2]),putVar('lb3', 轮播.split(";")[3])) : null;
    var zd = typeof(折叠) !== 'undefined' ? 折叠.split(";") : [];
    typeof(推荐1) !== 'undefined' ? (rec1 = 推荐1.split(";"), putVar('r11', rec1[3]), putVar('r12', rec1[4])) : null;
    typeof(推荐2) !== 'undefined' ? (rec2 = 推荐2.split(";"), putVar('r21', rec2[3]), putVar('r22', rec2[4])) : null;
    typeof(推荐3) !== 'undefined' ? (rec3 = 推荐3.split(";"), putVar('r31', rec3[3]), putVar('r32', rec3[4])) : null;
    typeof(推荐4) !== 'undefined' ? (rec4 = 推荐4.split(";"), putVar('r41', rec4[3]), putVar('r42', rec4[4])) : null;
    typeof(推荐5) !== 'undefined' ? (rec5 = 推荐5.split(";"), putVar('r51', rec5[3]), putVar('r52', rec5[4])) : null;
    typeof(推荐6) !== 'undefined' ? (rec6 = 推荐6.split(";"), putVar('r61', rec6[3]), putVar('r62', rec6[4])) : null;
    typeof(推荐7) !== 'undefined' ? (rec7 = 推荐7.split(";"), putVar('r71', rec7[3]), putVar('r72', rec7[4])) : null;
    typeof 片库 !== 'undefined' && 片库 !== false ? (putVar('pk1', 片库.split(";")[1]), putVar('pk2', 片库.split(";")[2])) : null;
    typeof 热榜 !== 'undefined' && 热榜 !== false ? (putVar('r1', 热榜.split(";")[1]), putVar('r2', 热榜.split(";")[2]), putVar('r3', 热榜.split(";")[3]), putVar('r4', 热榜.split(";")[4])) : null;
    var r = typeof(热榜) !== 'undefined' && 热榜 !== false ? 热榜.split(";") : undefined;
    var tt = typeof(top) !== 'undefined' ? top.split(";") : undefined;
    typeof top !== 'undefined' && top !== false ? (putVar('tt1', top.split(";")[1]), putVar('tt2', top.split(";")[2]),putVar('tt0', top.split(";")[0]), putVar('tt3', top.split(";")[3]), putVar('tt4', top.split(";")[4])) : null;
    var g = typeof(更新) !== 'undefined' && 更新 !== false ? 更新.split(";") : undefined;
    var n1 = typeof(new1) !== 'undefined' && new1 !== false ? new1.split(";") : undefined;
    var n2 = typeof(new2) !== 'undefined' && new2 !== false ? new2.split(";") : undefined;
// 存储指定ua变量
let 指定ua = (typeof(指定ua) === 'undefined' || !指定ua) ? false : 指定ua;
putMyVar('指定ua', 指定ua);
// 存储 ua 变量
let ua = config.ua === '手机' ? MOBILE_UA : PC_UA;
if (config.指定ua) {
    ua = config.指定ua;
}
if (指定ua && typeof(指定ua) === 'string') {
    ua = 指定ua;
}
putMyVar('ua', ua);
// 存储指定cookie变量
let 指定cookie = (typeof(指定cookie) === 'undefined' || !指定cookie) ? getMyVar('cookie', '') : 指定cookie;
putMyVar('指定cookie', 指定cookie);
// 存储编码变量
let 编码 = (typeof(编码) === 'undefined' || !编码) ? false : 编码;
putMyVar('编码', 编码);
// 存储 extra_headers 变量
let extra_headers = '';
if (编码) {
    extra_headers = {
        "content-type": "charset=" + 编码 || 'utf-8',
    };
}
putMyVar('extra_headers', JSON.stringify(extra_headers));

    var HomeUrl=getHomepageUrl(首页);
    putMyVar('HomeUrl',HomeUrl)
    var d = [];
    var d_pre= [];
    var page = MY_PAGE;
    if (page === 1) {
        for(var i in HomemenuNav){
            d.push(
                HomemenuNav[i]
            )};
        };
    var Icon_prefix = 'http://123.56.105.145/tubiao/more/';
    var selnav=storage0.getItem("navtitle","首页");
    var nowcoltype = storage0.getItem("Icon样式");
    const navtitle = storage0.getItem("navtitle", "首页");

    switch (navtitle) {
      case "首页":
      $.Loading(d);
      
    var shtml =$.获取源码(首页,ua,'',指定cookie,extra_headers);
        if (page == 1) {
        
        if (!!lb[0] || !!lb[1]) {
    try {    

            var lundata = pdfa(shtml, lb[0]).map((x) => {
                require(getVar('Bt依赖'));
    
    var lunimg= $.processImageUrl(pd(x, lb[1]));
                return {
                    title:pdfh(x, lb[2]||t[1]),
                    img: lunimg,
                    url: pd(x, t[4]) + "#immersiveTheme#"
                }
           
            });
            
            require(getVar('Bt依赖'));
            
            if (getItem("轮播", "on") == "on") {
                banner(MY_RULE.title, true, d, lundata, {
                    time: 5000,
                    col_type: 'card_pic_1',
                    desc: '0'
                })
            }
    } catch(e) {};    
        }       
 
    if(!!w){
    try{
    if(!!w[0]||!!w[1]){    
    var w_Folded = red('追剧周表📪');
    var w_Expanded = red('追剧周表📬');
    var ws_pic = $.getImage('http://123.56.105.145/tubiao/more/297.png');
    var w_fold = getMyVar('ws.group', "1");
    d.push({
        title: w_Expanded,
        pic_url: ws_pic,
        url: $('#noLoading#').lazyRule((w_Expanded, w_Folded) => {
            var w_fold = getMyVar('ws.group', "1");
            putMyVar('ws.group', w_fold == "1" ? "0" :"1");
            updateItem('wsfold_button', { title: w_fold == '0' ? w_Expanded : w_Folded }); 
            $.handleFold(w_fold,'Sws_cls',"wsfold_button",'Swscls',MY_RULE.title)                      
            return "hiker://empty";
        },w_Expanded, w_Folded),
        col_type: "avatar",
        extra: {
            id: 'wsfold_button',
            longClick: [{
                title: getItem("weeksorder", "off") == "on" ? "状态：周日排第一" : "状态：周一排第一",
                js: $.toString(() => {
                    if (getItem("weeksorder", "off") == "on") {
                        clearItem("weeksorder");
                    } else {
                        setItem("weeksorder", "on");
                    };
                    clearMyVar("weeknum")
                    refreshPage(false);
                    return getItem("weeksorder", "off") == "on" ? "toast://已调整周日排第一" : "toast://已调整周一排第一";
                })
            }
            /*, {
                            title: "OFF",
                            js: $.toString(() => {
                                setItem("隐藏", "off");
                                return "toast://已关闭";
                            })
                        }*/
        ]
        }
    });

    d.push({
                    col_type: "blank_block"
                });
    var webweeks= $.getWeekOrder(shtml,w[0]);
    var defaultweeks = getItem("weeksorder", "off") == "on" ? [ "周日","周一", "周二", "周三", "周四", "周五", "周六"] :[ "周一", "周二", "周三", "周四", "周五", "周六","周日"];    
    var weeks=webweeks ? webweeks : defaultweeks;
    var wkTonum = function(wk) {
        if (/周|星期/.test(wk)) {
            wk = wk.replace(/周|星期/, "");
        }
        var map =getItem("weeksorder", "off") == "on" ? {
            "日": 0,
            "一": 1,
            "二": 2,
            "三": 3,
            "四": 4,
            "五": 5,
            "六": 6
        } : {
            "一": 0,
            "二": 1,
            "三": 2,
            "四": 3,
            "五": 4,
            "六": 5,            
            "日": 6

        } ;
        return map[wk];
    }
    function getWeekDate() {
        var now = new Date();
        var day = now.getDay();
        var weeks = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
        var week = weeks[day];
        return week;
    }
    
    let now_Week = getWeekDate();
    let now_wnum=wkTonum(now_Week);
    function getHead(title) {
        return '☀' + '‘‘’’<strong><font color="#FA7298">' + title + '</front></strong>';
    }

//制作星期列表     
// 初始化函数，生成初始数据并存储到全局变量 d 中


// 定义 wsinitialize 函数
function wsinitialize(appId) {
    let weeknum = getMyVar(appId + "weeknum", JSON.stringify(now_wnum));
    weeks.forEach((it, i) => {
        let title = weeknum == i ? getHead(it) : it.replace('周', '');
        d.push({
            title: title,
            url: $("#noLoading##noHistory#").lazyRule((weeks, i, now_wnum, d, appId,首页) => {
                $.handleWeekSchedule(i, weeks, now_wnum, 'Sws', d, appId,首页);
                return "hiker://empty";
            }, weeks, i, now_wnum, d, appId,首页),
            col_type: "scroll_button",
            extra: {
                id: appId + "weekid" + i,
                cls: appId + "Swscls"
            },
        });
    });

    // 初始时加载数据
    let wk_num = getMyVar(appId + "weeknum", JSON.stringify(now_wnum));
    var Sel_ws = pdfa(shtml, wklist(wk_num, w[1]));
    $.wsprocessItems(Sel_ws, 'Sws', false, d, appId);
}

// 初始化调用
wsinitialize(MY_RULE.title);




     d.push({
                    col_type: "blank_block"
                });
    // }        
    }
}catch(e){};
    };
 
var pushItem = function(item, resultArray, prefix, returnJson, appId) {
    var img =$.processImageUrl(pd(item, t[2]));
    lb[0] == zd[1] ? (img =$.processImageUrl(pd(item, lb[1]))) : null;
    var itemJson = {
        title: pdfh(item, t[1] || lb[2]),
        url: pd(item, t[4]) + '#immersiveTheme#',
        col_type: getItem('首页折叠样式'),
        desc: pdfh(item, t[3]),
        img: img,
        extra: {
            cls: appId + prefix + "cls",
            id: appId + prefix + "id",
            title: pdfh(item, t[1]),
            img: img
        }
    };
    if (returnJson) {
        resultArray.push(itemJson);
    } else {
        d.push(itemJson);
    }
};

// 通用处理函数
var processItems = function(items, prefix, returnJson, appId) {
    var resultArray = [];
    items.forEach(function(item) {
        pushItem(item, resultArray, prefix, returnJson, appId);
    });
    return returnJson ? resultArray : d;
};

try{
//折叠1 
    if (typeof(zd[0]) !== 'undefined') {        
        var zd1name = zd[0];
        let Folded = '<b><span style="color: #FA7298">' + zd1name + '📪</span></b>';
        let Expanded = '<b><span style="color: #FA7298">' + zd1name + '📬</span></b>';
        var zdpic1 = $.getImage('http://123.56.105.145/tubiao/more/10.png');
        d.push({
            title: Expanded,
            pic_url: zdpic1,
            url: $('#noLoading#').lazyRule((Expanded, Folded) => {
                var fold1 = getMyVar('zd1.group', "1");
                putMyVar('zd1.group', fold1 == "1" ? "0" :"1");
                updateItem('zd1_button', { title: fold1 == '0' ? Expanded : Folded });
                $.handleFold(fold1,'zd1_cls',"zd1_button",'zd1cls',MY_RULE.title)                      
                return "hiker://empty";
            },Expanded, Folded),
            col_type: "avatar",
            extra: {
                id: 'zd1_button',
            }
        });
        var zd1 = pdfa(shtml, zd[1]);
        processItems(zd1, "zd1", false,MY_RULE.title);
    };
    
//折叠2
if (typeof(zd[2]) !== 'undefined') {        
    var zd2name = zd[2];
    let Folded = '<b><span style="color: #FA7298">' + zd2name + '📪</span></b>';
    let Expanded = '<b><span style="color: #FA7298">' + zd2name + '📬</span></b>';
    var zdpic2 = $.getImage('http://123.56.105.145/tubiao/more/10.png');
    d.push({
        title: Expanded,
        pic_url: zdpic2,
        url: $('#noLoading#').lazyRule((Expanded, Folded) => {
            var fold2 = getMyVar('zd2.group', "1");
            putMyVar('zd2.group', fold2 == "1" ? "0" :"1");
            updateItem('zd2_button', { title: fold2 == '0' ? Expanded : Folded });
            $.handleFold(fold2,'zd2_cls',"zd2_button",'zd2cls',MY_RULE.title)                      
            return "hiker://empty";
        },Expanded, Folded),
        col_type: "avatar",
        extra: {
            id: 'zd2_button',
        }
    });
    var zd2 = pdfa(shtml, zd[3]);
    processItems(zd2, "zd2", false,MY_RULE.title);
}
//折叠3
if (typeof(zd[4]) !== 'undefined') {        
    var zd3name = zd[4];
    let Folded = '<b><span style="color: #FA7298">' + zd3name + '📪</span></b>';
    let Expanded = '<b><span style="color: #FA7298">' + zd3name + '📬</span></b>';
    var zdpic3 = $.getImage('http://123.56.105.145/tubiao/more/10.png');
    d.push({
        title: Expanded,
        pic_url: zdpic3,
        url: $('#noLoading#').lazyRule((Expanded, Folded) => {
            var fold3 = getMyVar('zd3.group', "1");
            putMyVar('zd3.group', fold3 == "1" ? "0" :"1");
            updateItem('zd3_button', { title: fold3 == '0' ? Expanded : Folded });
            $.handleFold(fold3,'zd3_cls',"zd3_button",'zd3cls',MY_RULE.title)                      
            return "hiker://empty";
        },Expanded, Folded),
        col_type: "avatar",
        extra: {
       