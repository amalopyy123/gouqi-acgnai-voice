import { Context, Schema, h } from 'koishi'
import url from 'url'
import path from 'path'

export const name = 'gouqi-acgnai-voice'

export interface Config { }

export const Config = Schema.object({
  url: Schema.string().default('https://gsv.ai-lab.top/infer_single').description("url"),
  model_name: Schema.string().default('【原神】蒙德').description("model_name"),
  speaker_name: Schema.string().default('砂糖').description("speaker_name"),
  emotion: Schema.string().default('中立_neutral').description("emotion"),
  speed_facter: Schema.number().default(1).description('speed_facter'),
  split_bucket: Schema.boolean().default(true).description('split_bucket')
});
const moduleList = [
  {
    module_name: '【原神】蒙德', 'speaker_name_list':
      ["温迪",
        "凯亚",
        "迪奥娜",
        "迪卢克",
        "埃洛伊",
        "班尼特",
        "砂糖",
        "诺艾尔",
        "雷泽",
        "可莉",
        "优菈",
        "米卡",
        "莫娜",
        "阿贝多",
        "菲谢尔",
        "罗莎莉亚",
        "丽莎",
        "芭芭拉",
        "琴",
        "安柏"]
  },
  {
    module_name: '崩坏3', 'speaker_name_list': [
      "姬子",
      "黑希儿",
      "刻晴",
      "阿波尼亚",
      "菲谢尔&奥兹",
      "始源之律者",
      "爱酱",
      "理之律者&希儿",
      "特斯拉Zero",
      "萝莎莉娅",
      "渡尘之羽",
      "魇夜星渊",
      "炽愿吉星",
      "仿犹大",
      "梅比乌斯",
      "伏特加女孩",
      "赫丽娅",
      "松雀",
      "卡莲",
      "妖精爱莉",
      "寻梦者（女）",
      "识之律者",
      "失落迷迭",
      "符华",
      "死生之律者",
      "不灭星锚",
      "爱衣",
      "缭乱星棘",
      "理之律者（重装小兔）",
      "贝拉",
      "真理之律者",
      "迷城骇兔",
      "炽愿吉星&年糕",
      "天穹游侠",
      "苏莎娜",
      "理之律者",
      "时雨绮罗",
      "八重霞",
      "帕朵菲莉丝",
      "月下誓约",
      "雷之律者",
      "绯玉丸",
      "天命难逃",
      "天元骑英",
      "德丽莎",
      "羽兔",
      "圣剑幽兰黛尔",
      "伊甸",
      "月下初拥",
      "寻梦者（男）",
      "重装小兔",
      "八重樱",
      "暮光骑士",
      "灯",
      "西琳",
      "薪炎之律者",
      "菲谢尔",
      "幽兰黛尔",
      "普罗米修斯",
      "狂热蓝调",
      "科拉莉",
      "镇魂歌",
      "希娜狄雅",
      "瑟拉珮姆",
      "派蒙",
      "芽衣",
      "瑟莉姆",
      "希儿",
      "天光驰彻",
      "极地战刃",
      "丽塔",
      "次生银翼",
      "云墨丹心",
      "真理之律者（重装小兔）",
      "布洛妮娅",
      "爱莉希雅",
      "格蕾修",
      "苍玄",
      "朔夜观星",
      "李素裳",
      "花火",
      "天命难逃&手偶",
      "第六夜想曲",
      "薇塔",
      "渡鸦",
      "莉莉娅",
      "维尔薇",
      "卡萝尔",
      "绘星之卷",
      "若水",
      "空之律者",
      "终焉之律者",
      "明日香",
      "人之律者",
      "赤鸢",
      "琪亚娜",
      "薇塔（度星者）",
      "克莱因"]
  },
  {
    module_name: '【原神】稻妻', 'speaker_name_list': [
      "宵宫",
      "鹿野院平藏",
      "八重神子",
      "枫原万叶",
      "久岐忍",
      "绮良良",
      "雷电将军",
      "神里绫华",
      "九条裟罗",
      "神里绫人",
      "荒泷一斗",
      "五郎",
      "托马",
      "珊瑚宫心海",
      "早柚"]
  },
  {
    module_name: '鸣潮', 'speaker_name_list': [
      "渊武",
      "布兰特",
      "小女孩",
      "炽霞",
      "秧秧",
      "釉瑚",
      "巴多里奥",
      "灯灯",
      "芬莱克",
      "偃师",
      "桃祈",
      "长离",
      "秋水",
      "散华",
      "卡卡罗",
      "守岸人",
      "维里奈",
      "奈亚拉",
      "菲比",
      "小盈",
      "洛可可",
      "莫特斐",
      "白芷",
      "吟霖",
      "「角」",
      "珂莱塔",
      "弗洛洛",
      "今汐",
      "科波拉",
      "阿莱克斯司铎",
      "赞妮",
      "安可",
      "鉴心",
      "奇异的白猫",
      "克里斯托弗",
      "忌炎",
      "漂泊者_男",
      "椿",
      "禾盈",
      "伤痕",
      "凌阳",
      "漂泊者_女",
      "丹瑾",
      "贝诗",
      "折枝",
      "阿布",
      "辛夷",
      "文叔",
      "相里要",
      "1号演员"]
  },
  {
    module_name: '【原神】璃月', 'speaker_name_list': [
      "刻晴",
      "重云",
      "胡桃",
      "云堇",
      "钟离",
      "嘉明",
      "瑶瑶",
      "达达利亚",
      "行秋",
      "辛焱",
      "申鹤",
      "蓝砚",
      "北斗",
      "魈",
      "烟绯",
      "白术",
      "甘雨",
      "香菱",
      "七七",
      "夜兰",
      "闲云",
      "凝光"]
  },
  {
    module_name: '星穹铁道', 'speaker_name_list': [
      "姬子",
      "素裳",
      "米沙",
      "丹恒",
      "桑博",
      "白厄",
      "藿藿",
      "三月七",
      "知更鸟",
      "开拓者(男)",
      "真理医生",
      "阿格莱雅",
      "彦卿",
      "遐蝶",
      "椒丘",
      "大黑塔",
      "云璃",
      "艾丝妲",
      "万敌",
      "景元",
      "可可利亚",
      "符玄",
      "青雀",
      "黑天鹅",
      "杰帕德",
      "白露",
      "黄泉",
      "黑塔",
      "开拓者(女)",
      "灵砂",
      "瓦尔特",
      "帕姆",
      "钟表小子",
      "镜流",
      "卢卡",
      "迷迷",
      "貊泽",
      "阮•梅",
      "佩拉",
      "银枝",
      "星期日",
      "银狼",
      "玲可",
      "虎克",
      "驭空",
      "卡芙卡",
      "翡翠",
      "忘归人",
      "加拉赫",
      "克拉拉",
      "托帕&账账",
      "飞霄",
      "希儿",
      "砂金",
      "螺丝咕姆",
      "乱破",
      "史瓦罗",
      "刃",
      "布洛妮娅",
      "斯科特",
      "希露瓦",
      "罗刹",
      "花火",
      "停云",
      "尾巴",
      "缇宝",
      "雪衣",
      "寒鸦",
      "阿兰",
      "叽米",
      "娜塔莎",
      "桂乃芬",
      "流萤",
      "波提欧"]
  },
  {
    module_name: '【原神】枫丹', 'speaker_name_list': [
      "娜维娅",
      "莱欧斯利",
      "克洛琳德",
      "阿蕾奇诺",
      "千织",
      "那维莱特",
      "希格雯",
      "夏洛蒂",
      "菲米尼",
      "琳妮特",
      "林尼",
      "芙宁娜",
      "夏沃蕾",
      "艾梅莉埃"]
  },
  {
    module_name: '【原神】纳塔', 'speaker_name_list': [
      "基尼奇",
      "玛拉妮",
      "恰斯卡",
      "欧洛伦",
      "卡齐娜",
      "茜特菈莉",
      "玛薇卡",
      "希诺宁"]
  },
  {
    module_name: '【原神】降临者', 'speaker_name_list': [
      "戴因斯雷布",
      "派蒙",
      "荧",
      "空"
    ]
  },
  {
    module_name: '【原神】须弥', 'speaker_name_list': [
      "提纳里",
      "艾尔海森",
      "流浪者",
      "坎蒂丝",
      "赛诺",
      "莱依拉",
      "柯莱",
      "妮露",
      "纳西妲",
      "迪希雅",
      "卡维",
      "珐露珊",
      "多莉",
      "赛索斯"]
  },
]
export function apply(ctx: Context, config) {
  // write your plugin here
  ctx.command("mi-voice <prompts:text>")
    .alias("米说")
    .action(async ({ session, options: options2 }, input) => {
      try {
        if (h.select(input, 'img').length) {
          throw new Error("不允许输入图片");
        }
        let textList = h.select(input, 'text').map((item) => h.text(item.attrs.content));
        let textInput = '';
        textList.map(item => { textInput += item.attrs.content });
        let model_name = config.model_name;
        let speaker_name = config.speaker_name;
        //mi-voice --speaker_name 迪卢克 大家好，我叫哈基米
        //会转义为
        //{ speakerName: '迪卢克' }
        //console.log(options2);

        if (options2.hasOwnProperty('modelName')) {
          model_name = options2['modelName'];
        }
        if (options2.hasOwnProperty('speakerName')) {
          speaker_name = options2['speakerName'];
          //重新修正model_name
          let modelNameCorrect = false;
          for (let i = 0; i < moduleList.length; ++i) {
            if (moduleList[i].module_name == model_name &&
              moduleList[i].speaker_name_list.indexOf(speaker_name) !== -1) {
              modelNameCorrect = true;
              break;
            }
          }
          //console.log('modelNameCorrect:' + modelNameCorrect);
          if (!modelNameCorrect) {
            for (let i = 0; i < moduleList.length; ++i) {
              if (moduleList[i].speaker_name_list.indexOf(speaker_name) !== -1) {
                model_name = moduleList[i].module_name;
                break;
              }
            }
          }
        }
        const response = await ctx.http.post(
          config.url,
          {
            'access_token': 'guest',
            'model_name': model_name,
            'speaker_name': speaker_name,
            'prompt_text_lang': '中文',
            'emotion': config.emotion,
            'text': textInput,
            'text_lang': '中文',
            'top_k': 10,
            'top_p': 1,
            'temperature': 1,
            'text_split_method': '按标点符号切',
            'batch_size': 10,
            'batch_threshold': 0.75,
            'split_bucket': config.split_bucket,
            'speed_facter': config.speed_facter,
            'fragment_interval': 0.3,
            'media_type': 'wav',
            'parallel_infer': true,
            'repetition_penalty': 1.35,
            'seed': -1
          },
          {
            headers: {
              'accept-language': 'zh-CN,zh;q=0.9,zh-TW;q=0.8,ja;q=0.7',
              'cache-control': 'no-cache',
              'origin': 'https://gsv.acgnai.top',
              'pragma': 'no-cache',
              'priority': 'u=1, i',
              'referer': 'https://gsv.acgnai.top/',
              'sec-ch-ua': '"Google Chrome";v="135", "Not-A.Brand";v="8", "Chromium";v="135"',
              'sec-ch-ua-mobile': '?0',
              'sec-ch-ua-platform': '"Windows"',
              'sec-fetch-dest': 'empty',
              'sec-fetch-mode': 'cors',
              'sec-fetch-site': 'cross-site',
              'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36'
            }
          }
        );
        ctx.logger.info('请求返回', response);
        //console.log(response);
        // {
        //   msg: '推理成功!',
        //   audio_url: 'https://gsv.ai-lab.top/outputs/a384f00b91a253e75d9b7128c4be09d1.wav'
        // }

        if (!response.hasOwnProperty('audio_url') && response.audio_url != '') {
          ctx.logger.error(response);
          throw Error('返回不包含audio_url');
        }
        //let parsed = url.parse(response.audio_url);
        //let fileName = path.basename(parsed.pathname);
        //console.log(fileName);
        //will prompt error
        //let fileName = path.basename(parsed.pathname);
        await session.send(h.audio(response.audio_url));
      } catch (error) {
        await session.send(error.message);
      }
    });
}
