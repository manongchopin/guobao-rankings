/* 体育排名：榜单数据
   页面：sports-rankings.html

   一个 panel 下可以有多个 section，一个 section = 一张表。
   section.wide = true 时占满整行，否则两表并排（左 ATP / 右 WTA 就是这样排的）。

   section.columns 决定表头和列样式：
     c = "rank"    名次（窄，朱砂红衬线）
     c = "player"  球员（中文名，外籍球员下面附外文名）
     c = "country" 国家 / 地区（窄屏收起，改显示在球员名下方）
     c = "span"    年份区间等次要信息（窄屏保留）
     c = "points"  数值，右对齐

   rows 里：
     name  显示名（中文）
     en    外文原名（中国球员留空）
     titles  （世界榜前 16 与中国球员表）该球员的排名赛冠军列表，点击名字展开
     region  （仅中国香港）地区标注

   fetchedAt 是本地抓取时间；榜单"截至"时点写在各自 section.note 里。 */
window.SPORTS_RANKINGS = {
  "fetchedAt": "2026-12-22T18:26:33.671Z",
  "panels": {
    "snooker": {
      "id": "snooker",
      "title": "斯诺克",
      "status": "ok",
      "sections": [
        {
          "key": "world",
          "title": "世界排名",
          "sub": "2026/27 赛季 · 前 16",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "country",
              "label": "国家",
              "c": "country"
            },
            {
              "k": "points",
              "label": "积分",
              "c": "points"
            }
          ],
          "source": "https://www.snooker.org/res/index.asp?template=31&season=2026",
          "sourceLabel": "snooker.org · 世界排名",
          "note": "官方积分表，截至北爱尔兰公开赛后。",
          "rows": [
            {
              "rank": 1,
              "name": "吴宜泽",
              "en": "Wu Yize",
              "country": "中国",
              "points": "1,395,900"
            },
            {
              "rank": 2,
              "name": "赵心童",
              "en": "Zhao Xintong",
              "country": "中国",
              "points": "1,305,300"
            },
            {
              "rank": 3,
              "name": "贾德·特鲁姆普",
              "en": "Judd Trump",
              "country": "英格兰",
              "points": "1,122,550"
            },
            {
              "rank": 4,
              "name": "尼尔·罗伯逊",
              "en": "Neil Robertson",
              "country": "澳大利亚",
              "points": "1,098,350"
            },
            {
              "rank": 5,
              "name": "马克·塞尔比",
              "en": "Mark Selby",
              "country": "英格兰",
              "points": "1,076,250"
            },
            {
              "rank": 6,
              "name": "约翰·希金斯",
              "en": "John Higgins",
              "country": "苏格兰",
              "points": "977,350"
            },
            {
              "rank": 7,
              "name": "肖恩·墨菲",
              "en": "Shaun Murphy",
              "country": "英格兰",
              "points": "881,250"
            },
            {
              "rank": 8,
              "name": "凯伦·威尔逊",
              "en": "Kyren Wilson",
              "country": "英格兰",
              "points": "846,350"
            },
            {
              "rank": 9,
              "name": "马克·威廉姆斯",
              "en": "Mark J Williams",
              "country": "威尔士",
              "points": "802,650"
            },
            {
              "rank": 10,
              "name": "巴里·霍金斯",
              "en": "Barry Hawkins",
              "country": "英格兰",
              "points": "570,800"
            },
            {
              "rank": 11,
              "name": "罗尼·奥沙利文",
              "en": "Ronnie O'Sullivan",
              "country": "英格兰",
              "points": "536,000"
            },
            {
              "rank": 12,
              "name": "马克·艾伦",
              "en": "Mark Allen",
              "country": "北爱尔兰",
              "points": "490,400"
            },
            {
              "rank": 13,
              "name": "克里斯·沃克林",
              "en": "Chris Wakelin",
              "country": "英格兰",
              "points": "482,350"
            },
            {
              "rank": 14,
              "name": "常冰玉",
              "en": "Chang Bingyu",
              "country": "中国",
              "points": "451,100"
            },
            {
              "rank": 15,
              "name": "肖国栋",
              "en": "Xiao Guodong",
              "country": "中国",
              "points": "449,400"
            },
            {
              "rank": 16,
              "name": "周跃龙",
              "en": "Zhou Yuelong",
              "country": "中国",
              "points": "402,300"
            }
          ],
          "compared": true
        },
        {
          "key": "centuries",
          "title": "历史单杆过百",
          "sub": "累计杆数 · 前 16",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "total",
              "label": "过百总数",
              "c": "points"
            }
          ],
          "source": "https://snookerinfo.co.uk/",
          "sourceLabel": "SnookerInfo · 100+ Centuries",
          "note": "收录职业生涯过百数达 100 杆以上的球员。",
          "rows": [
            {
              "rank": 1,
              "name": "罗尼·奥沙利文",
              "en": "Ronnie O'Sullivan",
              "total": "1,343"
            },
            {
              "rank": 2,
              "name": "贾德·特鲁姆普",
              "en": "Judd Trump",
              "total": "1,173"
            },
            {
              "rank": 3,
              "name": "约翰·希金斯",
              "en": "John Higgins",
              "total": "1,082"
            },
            {
              "rank": 4,
              "name": "尼尔·罗伯逊",
              "en": "Neil Robertson",
              "total": "1,059"
            },
            {
              "rank": 5,
              "name": "马克·塞尔比",
              "en": "Mark Selby",
              "total": "981"
            },
            {
              "rank": 6,
              "name": "肖恩·墨菲",
              "en": "Shaun Murphy",
              "total": "798"
            },
            {
              "rank": 7,
              "name": "斯蒂芬·亨德利",
              "en": "Stephen Hendry",
              "total": "777",
              "retired": true
            },
            {
              "rank": 8,
              "name": "丁俊晖",
              "en": "Ding Junhui",
              "total": "742"
            },
            {
              "rank": 9,
              "name": "马克·威廉姆斯",
              "en": "Mark J Williams",
              "total": "716"
            },
            {
              "rank": 10,
              "name": "马克·艾伦",
              "en": "Mark Allen",
              "total": "705"
            },
            {
              "rank": 11,
              "name": "斯图尔特·宾汉姆",
              "en": "Stuart Bingham",
              "total": "631"
            },
            {
              "rank": 12,
              "name": "凯伦·威尔逊",
              "en": "Kyren Wilson",
              "total": "597"
            },
            {
              "rank": 13,
              "name": "傅家俊",
              "en": "Marco Fu",
              "total": "575"
            },
            {
              "rank": 14,
              "name": "斯蒂芬·马奎尔",
              "en": "Stephen Maguire",
              "total": "553"
            },
            {
              "rank": 15,
              "name": "巴里·霍金斯",
              "en": "Barry Hawkins",
              "total": "539"
            },
            {
              "rank": 16,
              "name": "瑞恩·戴",
              "en": "Ryan Day",
              "total": "493"
            }
          ],
          "compared": true
        },
        {
          "key": "maxes",
          "title": "147 满分杆",
          "sub": "累计杆数 · 前 16",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "c147",
              "label": "147 杆数",
              "c": "points"
            }
          ],
          "source": "https://snookerinfo.co.uk/",
          "sourceLabel": "SnookerInfo · 过百榜 147 列",
          "note": "取自同一张过百榜的 147 列，因此只覆盖过百 100 杆以上的球员；过百不足 100 杆的球员不在其内。",
          "rows": [
            {
              "rank": 1,
              "name": "罗尼·奥沙利文",
              "en": "Ronnie O'Sullivan",
              "c147": 17
            },
            {
              "rank": 2,
              "name": "约翰·希金斯",
              "en": "John Higgins",
              "c147": 13
            },
            {
              "rank": 3,
              "name": "斯蒂芬·亨德利",
              "en": "Stephen Hendry",
              "c147": 11,
              "retired": true
            },
            {
              "rank": 4,
              "name": "肖恩·墨菲",
              "en": "Shaun Murphy",
              "c147": 10
            },
            {
              "rank": 5,
              "name": "贾德·特鲁姆普",
              "en": "Judd Trump",
              "c147": 9
            },
            {
              "rank": 6,
              "name": "斯图尔特·宾汉姆",
              "en": "Stuart Bingham",
              "c147": 9
            },
            {
              "rank": 7,
              "name": "塔猜亚·乌诺",
              "en": "Thepchaiya Un-Nooh",
              "c147": 8
            },
            {
              "rank": 8,
              "name": "丁俊晖",
              "en": "Ding Junhui",
              "c147": 7
            },
            {
              "rank": 9,
              "name": "马克·塞尔比",
              "en": "Mark Selby",
              "c147": 6
            },
            {
              "rank": 10,
              "name": "加里·威尔逊",
              "en": "Gary Wilson",
              "c147": 6
            },
            {
              "rank": 11,
              "name": "尼尔·罗伯逊",
              "en": "Neil Robertson",
              "c147": 5
            },
            {
              "rank": 12,
              "name": "马克·艾伦",
              "en": "Mark Allen",
              "c147": 5
            },
            {
              "rank": 13,
              "name": "凯伦·威尔逊",
              "en": "Kyren Wilson",
              "c147": 5
            },
            {
              "rank": 14,
              "name": "傅家俊",
              "en": "Marco Fu",
              "c147": 5
            },
            {
              "rank": 15,
              "name": "汤姆·福德",
              "en": "Tom Ford",
              "c147": 5
            },
            {
              "rank": 16,
              "name": "张安达",
              "en": "Zhang Anda",
              "c147": 5
            }
          ],
          "compared": true
        },
        {
          "key": "champ",
          "title": "排名赛冠军 · 世界",
          "sub": "历史累计 · 前 16 · 点名字看明细",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "span",
              "label": "首冠—末冠",
              "c": "span"
            },
            {
              "k": "wins",
              "label": "冠军数",
              "c": "points"
            }
          ],
          "source": "https://snookerinfo.co.uk/ranking-winners/",
          "sourceLabel": "SnookerInfo · Ranking Winners",
          "note": "按排名赛冠军总数排序，含现役与退役球员。点击球员名可展开其全部冠军（年份 + 赛事）。",
          "rows": [
            {
              "rank": 1,
              "name": "罗尼·奥沙利文",
              "en": "Ronnie O'Sullivan",
              "span": "1993-2024",
              "wins": 41,
              "titles": [
                {
                  "y": "1993",
                  "e": "UK Championship"
                },
                {
                  "y": "1994",
                  "e": "British Open"
                },
                {
                  "y": "1996",
                  "e": "Asian Classic"
                },
                {
                  "y": "1996",
                  "e": "German Open"
                },
                {
                  "y": "1997",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "1998",
                  "e": "Scottish Open"
                },
                {
                  "y": "1999",
                  "e": "China Open"
                },
                {
                  "y": "2000",
                  "e": "Scottish Open (2)"
                },
                {
                  "y": "2000",
                  "e": "China Open (2)"
                },
                {
                  "y": "2001",
                  "e": "World Championship"
                },
                {
                  "y": "2001",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "2003",
                  "e": "European Open"
                },
                {
                  "y": "2003",
                  "e": "Irish Masters"
                },
                {
                  "y": "2004",
                  "e": "Welsh Open"
                },
                {
                  "y": "2004",
                  "e": "World Championship (2)"
                },
                {
                  "y": "2004",
                  "e": "Grand Prix"
                },
                {
                  "y": "2005",
                  "e": "Welsh Open (2)"
                },
                {
                  "y": "2005",
                  "e": "Irish Masters (2)"
                },
                {
                  "y": "2007",
                  "e": "UK Championship (4)"
                },
                {
                  "y": "2008",
                  "e": "World Championship (3)"
                },
                {
                  "y": "2008",
                  "e": "Northern Ireland Trophy"
                },
                {
                  "y": "2009",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2012",
                  "e": "German Masters (2)"
                },
                {
                  "y": "2012",
                  "e": "World Championship (4)"
                },
                {
                  "y": "2013",
                  "e": "World Championship (5)"
                },
                {
                  "y": "2014",
                  "e": "Welsh Open (3)"
                },
                {
                  "y": "2014",
                  "e": "UK Championship (5)"
                },
                {
                  "y": "2016",
                  "e": "Welsh Open (4)"
                },
                {
                  "y": "2017",
                  "e": "English Open"
                },
                {
                  "y": "2017",
                  "e": "Shanghai Masters (2)"
                },
                {
                  "y": "2017",
                  "e": "UK Championship (6)"
                },
                {
                  "y": "2018",
                  "e": "World Grand Prix"
                },
                {
                  "y": "2018",
                  "e": "Players Championship"
                },
                {
                  "y": "2018",
                  "e": "UK Championship (7)"
                },
                {
                  "y": "2019",
                  "e": "Players Championship (2)"
                },
                {
                  "y": "2019",
                  "e": "Tour Championship"
                },
                {
                  "y": "2020",
                  "e": "World Championship (6)"
                },
                {
                  "y": "2021",
                  "e": "World Grand Prix (2)"
                },
                {
                  "y": "2022",
                  "e": "World Championship (7)"
                },
                {
                  "y": "2023",
                  "e": "UK Championship (8)"
                },
                {
                  "y": "2024",
                  "e": "World Grand Prix (3)"
                }
              ]
            },
            {
              "rank": 2,
              "name": "斯蒂芬·亨德利",
              "en": "Stephen Hendry",
              "span": "1987-2005",
              "wins": 36,
              "titles": [
                {
                  "y": "1987",
                  "e": "Grand Prix"
                },
                {
                  "y": "1988",
                  "e": "British Open"
                },
                {
                  "y": "1989",
                  "e": "Asian Open"
                },
                {
                  "y": "1989",
                  "e": "Dubai Classic"
                },
                {
                  "y": "1989",
                  "e": "UK Championship"
                },
                {
                  "y": "1990",
                  "e": "World Championship"
                },
                {
                  "y": "1990",
                  "e": "Grand Prix (2)"
                },
                {
                  "y": "1990",
                  "e": "Asian Open (2)"
                },
                {
                  "y": "1990",
                  "e": "Dubai Classic (2)"
                },
                {
                  "y": "1990",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "1991",
                  "e": "British Open (2)"
                },
                {
                  "y": "1991",
                  "e": "Grand Prix (3)"
                },
                {
                  "y": "1992",
                  "e": "Welsh Open"
                },
                {
                  "y": "1992",
                  "e": "World Championship (2)"
                },
                {
                  "y": "1993",
                  "e": "International Open"
                },
                {
                  "y": "1993",
                  "e": "World Championship (3)"
                },
                {
                  "y": "1993",
                  "e": "Dubai Classic (3)"
                },
                {
                  "y": "1993",
                  "e": "European Open"
                },
                {
                  "y": "1994",
                  "e": "World Championship (4)"
                },
                {
                  "y": "1994",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "1994",
                  "e": "European Open (2)"
                },
                {
                  "y": "1995",
                  "e": "World Championship (5)"
                },
                {
                  "y": "1995",
                  "e": "Grand Prix (4)"
                },
                {
                  "y": "1995",
                  "e": "UK Championship (4)"
                },
                {
                  "y": "1996",
                  "e": "World Championship (6)"
                },
                {
                  "y": "1996",
                  "e": "UK Championship (5)"
                },
                {
                  "y": "1997",
                  "e": "Welsh Open (2)"
                },
                {
                  "y": "1997",
                  "e": "International Open (2)"
                },
                {
                  "y": "1998",
                  "e": "Thailand Masters (3)"
                },
                {
                  "y": "1999",
                  "e": "Scottish Open (3)"
                },
                {
                  "y": "1999",
                  "e": "World Championship (7)"
                },
                {
                  "y": "1999 (Sep)",
                  "e": "British Open (3)"
                },
                {
                  "y": "2001",
                  "e": "European Open (3)"
                },
                {
                  "y": "2003",
                  "e": "Welsh Open (3)"
                },
                {
                  "y": "2003",
                  "e": "British Open (4)"
                },
                {
                  "y": "2005",
                  "e": "Malta Cup (4)"
                }
              ],
              "retired": true
            },
            {
              "rank": 3,
              "name": "约翰·希金斯",
              "en": "John Higgins",
              "span": "1994-2025",
              "wins": 33,
              "titles": [
                {
                  "y": "1994",
                  "e": "Grand Prix"
                },
                {
                  "y": "1995",
                  "e": "International Open"
                },
                {
                  "y": "1995",
                  "e": "British Open"
                },
                {
                  "y": "1995",
                  "e": "German Open"
                },
                {
                  "y": "1996",
                  "e": "International Open (2)"
                },
                {
                  "y": "1997",
                  "e": "European Open"
                },
                {
                  "y": "1997",
                  "e": "German Open (2)"
                },
                {
                  "y": "1998",
                  "e": "British Open (2)"
                },
                {
                  "y": "1998",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "1998",
                  "e": "UK Championship"
                },
                {
                  "y": "1999",
                  "e": "China International"
                },
                {
                  "y": "1999",
                  "e": "Grand Prix (2)"
                },
                {
                  "y": "2000",
                  "e": "Welsh Open"
                },
                {
                  "y": "2000",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2001",
                  "e": "British Open (3)"
                },
                {
                  "y": "2004",
                  "e": "British Open (4)"
                },
                {
                  "y": "2005",
                  "e": "Grand Prix (3)"
                },
                {
                  "y": "2007",
                  "e": "World Snooker Championship (2)"
                },
                {
                  "y": "2008",
                  "e": "Grand Prix (4)"
                },
                {
                  "y": "2009",
                  "e": "World Snooker Championship (3)"
                },
                {
                  "y": "2010",
                  "e": "Welsh Open (2)"
                },
                {
                  "y": "2010",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "2011",
                  "e": "Welsh Open (3)"
                },
                {
                  "y": "2011",
                  "e": "World Snooker Championship (4)"
                },
                {
                  "y": "2012",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2015",
                  "e": "Welsh Open (4)"
                },
                {
                  "y": "2015",
                  "e": "Australian Goldfields Open"
                },
                {
                  "y": "2015",
                  "e": "International Championship"
                },
                {
                  "y": "2017",
                  "e": "Indian Open"
                },
                {
                  "y": "2018",
                  "e": "Welsh Open (5)"
                },
                {
                  "y": "2021",
                  "e": "Players Championship"
                },
                {
                  "y": "2025",
                  "e": "World Open (5)"
                },
                {
                  "y": "2025",
                  "e": "Tour Championship"
                }
              ]
            },
            {
              "rank": 4,
              "name": "贾德·特鲁姆普",
              "en": "Judd Trump",
              "span": "2011-2026",
              "wins": 32,
              "titles": [
                {
                  "y": "2011",
                  "e": "China Open"
                },
                {
                  "y": "2011",
                  "e": "UK Championship"
                },
                {
                  "y": "2012",
                  "e": "International Championship"
                },
                {
                  "y": "2014",
                  "e": "Australian Goldfields Open"
                },
                {
                  "y": "2016",
                  "e": "China Open (2)"
                },
                {
                  "y": "2016",
                  "e": "European Masters"
                },
                {
                  "y": "2017",
                  "e": "Players Championship"
                },
                {
                  "y": "2017",
                  "e": "European Masters (2)"
                },
                {
                  "y": "2018",
                  "e": "Northern Ireland Open"
                },
                {
                  "y": "2019",
                  "e": "World Grand Prix (2)"
                },
                {
                  "y": "2019",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2019",
                  "e": "International Championship (2)"
                },
                {
                  "y": "2019",
                  "e": "World Open"
                },
                {
                  "y": "2019",
                  "e": "Northern Ireland Open (2)"
                },
                {
                  "y": "2020",
                  "e": "German Masters"
                },
                {
                  "y": "2020",
                  "e": "Players Championship (2)"
                },
                {
                  "y": "2020",
                  "e": "Gibraltar Open"
                },
                {
                  "y": "2020",
                  "e": "English Open"
                },
                {
                  "y": "2020",
                  "e": "Northern Ireland Open (3)"
                },
                {
                  "y": "2020",
                  "e": "World Grand Prix (3)"
                },
                {
                  "y": "2021",
                  "e": "German Masters (2)"
                },
                {
                  "y": "2021",
                  "e": "Gibraltar Open (2)"
                },
                {
                  "y": "2022",
                  "e": "Turkish Masters"
                },
                {
                  "y": "2023",
                  "e": "English Open (2)"
                },
                {
                  "y": "2023",
                  "e": "Wuhan Open"
                },
                {
                  "y": "2023",
                  "e": "Northern Ireland Open (4)"
                },
                {
                  "y": "2024",
                  "e": "German Masters (3)"
                },
                {
                  "y": "2024",
                  "e": "World Open (2)"
                },
                {
                  "y": "2024",
                  "e": "Saudi Arabia Snooker Masters"
                },
                {
                  "y": "2024",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2026",
                  "e": "German Masters (4)"
                },
                {
                  "y": "2026",
                  "e": "UK Championship (3)"
                }
              ]
            },
            {
              "rank": 5,
              "name": "史蒂夫·戴维斯",
              "en": "Steve Davis",
              "span": "1981-1995",
              "wins": 28,
              "titles": [
                {
                  "y": "1981",
                  "e": "World Championship"
                },
                {
                  "y": "1983",
                  "e": "World Championship (2)"
                },
                {
                  "y": "1983",
                  "e": "International Open"
                },
                {
                  "y": "1984",
                  "e": "The Classic"
                },
                {
                  "y": "1984",
                  "e": "World Championship (3)"
                },
                {
                  "y": "1984",
                  "e": "International Open (2)"
                },
                {
                  "y": "1984",
                  "e": "UK Championship"
                },
                {
                  "y": "1985",
                  "e": "Grand Prix"
                },
                {
                  "y": "1985",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "1986",
                  "e": "British Open"
                },
                {
                  "y": "1986",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "1987",
                  "e": "The Classic (2)"
                },
                {
                  "y": "1987",
                  "e": "World Championship (4)"
                },
                {
                  "y": "1987",
                  "e": "International Open (3)"
                },
                {
                  "y": "1987",
                  "e": "UK Championship (4)"
                },
                {
                  "y": "1988",
                  "e": "The Classic (3)"
                },
                {
                  "y": "1988",
                  "e": "World Championship (5)"
                },
                {
                  "y": "1988",
                  "e": "International Open (4)"
                },
                {
                  "y": "1988",
                  "e": "Grand Prix (2)"
                },
                {
                  "y": "1989",
                  "e": "World Championship (6)"
                },
                {
                  "y": "1989",
                  "e": "International Open (5)"
                },
                {
                  "y": "1989",
                  "e": "Grand Prix (3)"
                },
                {
                  "y": "1992",
                  "e": "The Classic (4)"
                },
                {
                  "y": "1992",
                  "e": "Asian Open"
                },
                {
                  "y": "1993",
                  "e": "European Open"
                },
                {
                  "y": "1993",
                  "e": "British Open (2)"
                },
                {
                  "y": "1994",
                  "e": "Welsh Open"
                },
                {
                  "y": "1995",
                  "e": "Welsh Open (2)"
                }
              ],
              "retired": true
            },
            {
              "rank": 6,
              "name": "马克·威廉姆斯",
              "en": "Mark J Williams",
              "span": "1996-2025",
              "wins": 27,
              "titles": [
                {
                  "y": "1996",
                  "e": "Welsh Open"
                },
                {
                  "y": "1996",
                  "e": "Grand Prix"
                },
                {
                  "y": "1997",
                  "e": "British Open"
                },
                {
                  "y": "1998",
                  "e": "Irish Open"
                },
                {
                  "y": "1999",
                  "e": "Welsh Open (2)"
                },
                {
                  "y": "1999",
                  "e": "Thailand Masters"
                },
                {
                  "y": "1999",
                  "e": "UK Championship"
                },
                {
                  "y": "2000",
                  "e": "Thailand Masters (2)"
                },
                {
                  "y": "2000",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2000",
                  "e": "Grand Prix (2)"
                },
                {
                  "y": "2002",
                  "e": "China Open"
                },
                {
                  "y": "2002",
                  "e": "Thailand Masters (3)"
                },
                {
                  "y": "2002",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2003",
                  "e": "World Snooker Championship (2)"
                },
                {
                  "y": "2003",
                  "e": "LG Cup (3)"
                },
                {
                  "y": "2006",
                  "e": "China Open (2)"
                },
                {
                  "y": "2010",
                  "e": "China Open (3)"
                },
                {
                  "y": "2011",
                  "e": "German Masters"
                },
                {
                  "y": "2017",
                  "e": "Northern Ireland Open"
                },
                {
                  "y": "2018",
                  "e": "German Masters (2)"
                },
                {
                  "y": "2018",
                  "e": "World Snooker Championship (3)"
                },
                {
                  "y": "2018",
                  "e": "World Open"
                },
                {
                  "y": "2021",
                  "e": "WST Pro Series"
                },
                {
                  "y": "2021",
                  "e": "British Open (2)"
                },
                {
                  "y": "2023",
                  "e": "British Open (3)"
                },
                {
                  "y": "2024",
                  "e": "Tour Championship"
                },
                {
                  "y": "2025",
                  "e": "Xi'an Grand Prix"
                }
              ]
            },
            {
              "rank": 7,
              "name": "尼尔·罗伯逊",
              "en": "Neil Robertson",
              "span": "2006-2025",
              "wins": 26,
              "titles": [
                {
                  "y": "2006",
                  "e": "Grand Prix"
                },
                {
                  "y": "2007",
                  "e": "Welsh Open"
                },
                {
                  "y": "2008",
                  "e": "Bahrain Championship"
                },
                {
                  "y": "2009",
                  "e": "Grand Prix (2)"
                },
                {
                  "y": "2010",
                  "e": "World Championship"
                },
                {
                  "y": "2010",
                  "e": "World Open (3)"
                },
                {
                  "y": "2013",
                  "e": "China Open"
                },
                {
                  "y": "2013",
                  "e": "Wuxi Classic"
                },
                {
                  "y": "2013",
                  "e": "UK Championship"
                },
                {
                  "y": "2014",
                  "e": "Wuxi Classic (2)"
                },
                {
                  "y": "2015",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2016",
                  "e": "Riga Masters"
                },
                {
                  "y": "2017",
                  "e": "Scottish Open"
                },
                {
                  "y": "2018",
                  "e": "Riga Masters (2)"
                },
                {
                  "y": "2019",
                  "e": "Welsh Open (2)"
                },
                {
                  "y": "2019",
                  "e": "China Open (2)"
                },
                {
                  "y": "2020",
                  "e": "European Masters"
                },
                {
                  "y": "2020",
                  "e": "World Grand Prix"
                },
                {
                  "y": "2020",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "2021",
                  "e": "Tour Championship"
                },
                {
                  "y": "2021",
                  "e": "English Open"
                },
                {
                  "y": "2022",
                  "e": "Players Championship"
                },
                {
                  "y": "2022",
                  "e": "Tour Championship (2)"
                },
                {
                  "y": "2024",
                  "e": "English Open (2)"
                },
                {
                  "y": "2025",
                  "e": "World Grand Prix (2)"
                },
                {
                  "y": "2025",
                  "e": "Saudi Arabia Snooker Masters"
                }
              ]
            },
            {
              "rank": 8,
              "name": "马克·塞尔比",
              "en": "Mark Selby",
              "span": "2008-2026",
              "wins": 26,
              "titles": [
                {
                  "y": "2008",
                  "e": "Welsh Open"
                },
                {
                  "y": "2011",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2012",
                  "e": "UK Championship"
                },
                {
                  "y": "2014",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2015",
                  "e": "German Masters"
                },
                {
                  "y": "2015",
                  "e": "China Open"
                },
                {
                  "y": "2016",
                  "e": "World Snooker Championship (2)"
                },
                {
                  "y": "2016",
                  "e": "Paul Hunter Classic"
                },
                {
                  "y": "2016",
                  "e": "International Championship"
                },
                {
                  "y": "2016",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2017",
                  "e": "China Open (2)"
                },
                {
                  "y": "2017",
                  "e": "World Snooker Championship (3)"
                },
                {
                  "y": "2017",
                  "e": "International Championship (2)"
                },
                {
                  "y": "2018",
                  "e": "China Open (3)"
                },
                {
                  "y": "2018",
                  "e": "China Championship"
                },
                {
                  "y": "2019",
                  "e": "English Open"
                },
                {
                  "y": "2019",
                  "e": "Scottish Open"
                },
                {
                  "y": "2020",
                  "e": "European Masters"
                },
                {
                  "y": "2020",
                  "e": "Scottish Open (2)"
                },
                {
                  "y": "2021",
                  "e": "World Snooker Championship (4)"
                },
                {
                  "y": "2022",
                  "e": "English Open (2)"
                },
                {
                  "y": "2023",
                  "e": "WST Classic"
                },
                {
                  "y": "2024",
                  "e": "British Open"
                },
                {
                  "y": "2025",
                  "e": "Welsh Open (2)"
                },
                {
                  "y": "2025",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "2026",
                  "e": "China Open (4)"
                }
              ]
            },
            {
              "rank": 9,
              "name": "丁俊晖",
              "en": "Ding Junhui",
              "span": "2005-2024",
              "wins": 15,
              "titles": [
                {
                  "y": "2005",
                  "e": "China Open"
                },
                {
                  "y": "2005",
                  "e": "UK Championship"
                },
                {
                  "y": "2006",
                  "e": "Northern Ireland Trophy"
                },
                {
                  "y": "2009",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2012",
                  "e": "Welsh Open"
                },
                {
                  "y": "2013",
                  "e": "Players Tour Championship Finals"
                },
                {
                  "y": "2013",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2013",
                  "e": "Indian Open"
                },
                {
                  "y": "2013",
                  "e": "International Championship"
                },
                {
                  "y": "2014",
                  "e": "German Masters"
                },
                {
                  "y": "2014",
                  "e": "China Open (2)"
                },
                {
                  "y": "2016",
                  "e": "Shanghai Masters (2)"
                },
                {
                  "y": "2017",
                  "e": "World Open"
                },
                {
                  "y": "2019",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "2024",
                  "e": "International Championship (2)"
                }
              ]
            },
            {
              "rank": 10,
              "name": "肖恩·墨菲",
              "en": "Shaun Murphy",
              "span": "2005-2025",
              "wins": 13,
              "titles": [
                {
                  "y": "2005",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2007",
                  "e": "Malta Cup"
                },
                {
                  "y": "2008",
                  "e": "UK Championship"
                },
                {
                  "y": "2011",
                  "e": "Players Tour Championship Finals"
                },
                {
                  "y": "2014",
                  "e": "World Open"
                },
                {
                  "y": "2016",
                  "e": "World Grand Prix"
                },
                {
                  "y": "2017",
                  "e": "Gibraltar Open"
                },
                {
                  "y": "2019",
                  "e": "China Championship"
                },
                {
                  "y": "2020",
                  "e": "Welsh Open"
                },
                {
                  "y": "2023",
                  "e": "Players Championship (2)"
                },
                {
                  "y": "2023",
                  "e": "Tour Championship"
                },
                {
                  "y": "2023",
                  "e": "Championship League"
                },
                {
                  "y": "2025",
                  "e": "British Open"
                }
              ]
            },
            {
              "rank": 11,
              "name": "马克·艾伦",
              "en": "Mark Allen",
              "span": "2012-2025",
              "wins": 12,
              "titles": [
                {
                  "y": "2012",
                  "e": "World Open"
                },
                {
                  "y": "2013",
                  "e": "World Open (2)"
                },
                {
                  "y": "2016",
                  "e": "Players Tour Championship Finals"
                },
                {
                  "y": "2018",
                  "e": "International Championship"
                },
                {
                  "y": "2018",
                  "e": "Scottish Open"
                },
                {
                  "y": "2021",
                  "e": "Northern Ireland Open"
                },
                {
                  "y": "2022",
                  "e": "Northern Ireland Open (2)"
                },
                {
                  "y": "2022",
                  "e": "UK Championship"
                },
                {
                  "y": "2023",
                  "e": "World Grand Prix"
                },
                {
                  "y": "2023",
                  "e": "Snooker Shoot Out"
                },
                {
                  "y": "2024",
                  "e": "Players Championship"
                },
                {
                  "y": "2025",
                  "e": "English Open"
                }
              ]
            },
            {
              "rank": 12,
              "name": "凯伦·威尔逊",
              "en": "Kyren Wilson",
              "span": "2015-2026",
              "wins": 12,
              "titles": [
                {
                  "y": "2015",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2018",
                  "e": "Paul Hunter Classic"
                },
                {
                  "y": "2019",
                  "e": "German Masters"
                },
                {
                  "y": "2020",
                  "e": "Championship League"
                },
                {
                  "y": "2022",
                  "e": "European Masters"
                },
                {
                  "y": "2024",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2024",
                  "e": "Xi'an Grand Prix"
                },
                {
                  "y": "2024",
                  "e": "Northern Ireland Open"
                },
                {
                  "y": "2025",
                  "e": "German Masters (2)"
                },
                {
                  "y": "2025",
                  "e": "Players Championship"
                },
                {
                  "y": "2026",
                  "e": "Northern Ireland Open (2)"
                },
                {
                  "y": "2026",
                  "e": "International Championship"
                }
              ]
            },
            {
              "rank": 13,
              "name": "吉米·怀特",
              "en": "Jimmy White",
              "span": "1986-2004",
              "wins": 10,
              "titles": [
                {
                  "y": "1986",
                  "e": "The Classic"
                },
                {
                  "y": "1986",
                  "e": "Grand Prix"
                },
                {
                  "y": "1987",
                  "e": "British Open"
                },
                {
                  "y": "1988",
                  "e": "Canadian Masters"
                },
                {
                  "y": "1991",
                  "e": "The Classic (2)"
                },
                {
                  "y": "1992",
                  "e": "European Open"
                },
                {
                  "y": "1992",
                  "e": "British Open (2)"
                },
                {
                  "y": "1992",
                  "e": "Grand Prix (2)"
                },
                {
                  "y": "1992",
                  "e": "UK Championship"
                },
                {
                  "y": "2004",
                  "e": "Players Championship"
                }
              ]
            },
            {
              "rank": 14,
              "name": "彼得·艾伯顿",
              "en": "Peter Ebdon",
              "span": "1993-2012",
              "wins": 9,
              "titles": [
                {
                  "y": "1993",
                  "e": "Grand Prix"
                },
                {
                  "y": "1997",
                  "e": "Thailand Open"
                },
                {
                  "y": "2000",
                  "e": "British Open"
                },
                {
                  "y": "2001",
                  "e": "Scottish Open"
                },
                {
                  "y": "2002",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2004",
                  "e": "Irish Masters"
                },
                {
                  "y": "2006",
                  "e": "UK Championship"
                },
                {
                  "y": "2009",
                  "e": "China Open"
                },
                {
                  "y": "2012",
                  "e": "China Open (2)"
                }
              ],
              "retired": true
            },
            {
              "rank": 15,
              "name": "约翰·帕罗特",
              "en": "John Parrott",
              "span": "1989-1996",
              "wins": 9,
              "titles": [
                {
                  "y": "1989",
                  "e": "European Open"
                },
                {
                  "y": "1990",
                  "e": "European Open (2)"
                },
                {
                  "y": "1991",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "1991",
                  "e": "Dubai Classic"
                },
                {
                  "y": "1991",
                  "e": "UK Championship"
                },
                {
                  "y": "1992",
                  "e": "Dubai Classic (2)"
                },
                {
                  "y": "1994",
                  "e": "International Open"
                },
                {
                  "y": "1995",
                  "e": "Thailand Classic (3)"
                },
                {
                  "y": "1996",
                  "e": "European Open (3)"
                }
              ],
              "retired": true
            },
            {
              "rank": 16,
              "name": "阿里·卡特",
              "en": "Allister Carter",
              "span": "2009-2026",
              "wins": 7,
              "titles": [
                {
                  "y": "2009",
                  "e": "Welsh Open"
                },
                {
                  "y": "2010",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2013",
                  "e": "German Masters"
                },
                {
                  "y": "2016",
                  "e": "World Open"
                },
                {
                  "y": "2023",
                  "e": "German Masters (2)"
                },
                {
                  "y": "2024",
                  "e": "Championship League"
                },
                {
                  "y": "2026",
                  "e": "English Open"
                }
              ]
            }
          ],
          "compared": true
        },
        {
          "key": "china",
          "title": "中国球员 · 排名赛冠军",
          "sub": "全部球员 · 点名字看明细",
          "wide": true,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "span",
              "label": "首冠—末冠",
              "c": "span"
            },
            {
              "k": "wins",
              "label": "冠军数",
              "c": "points"
            }
          ],
          "source": "https://snookerinfo.co.uk/ranking-winners/",
          "sourceLabel": "SnookerInfo · Ranking Winners",
          "note": "合计 35 个排名赛冠军。点击球员名可展开其全部冠军（年份 + 赛事）。",
          "rows": [
            {
              "rank": 1,
              "name": "丁俊晖",
              "span": "2005-2024",
              "wins": 15,
              "titles": [
                {
                  "y": "2005",
                  "e": "China Open"
                },
                {
                  "y": "2005",
                  "e": "UK Championship"
                },
                {
                  "y": "2006",
                  "e": "Northern Ireland Trophy"
                },
                {
                  "y": "2009",
                  "e": "UK Championship (2)"
                },
                {
                  "y": "2012",
                  "e": "Welsh Open"
                },
                {
                  "y": "2013",
                  "e": "Players Tour Championship Finals"
                },
                {
                  "y": "2013",
                  "e": "Shanghai Masters"
                },
                {
                  "y": "2013",
                  "e": "Indian Open"
                },
                {
                  "y": "2013",
                  "e": "International Championship"
                },
                {
                  "y": "2014",
                  "e": "German Masters"
                },
                {
                  "y": "2014",
                  "e": "China Open (2)"
                },
                {
                  "y": "2016",
                  "e": "Shanghai Masters (2)"
                },
                {
                  "y": "2017",
                  "e": "World Open"
                },
                {
                  "y": "2019",
                  "e": "UK Championship (3)"
                },
                {
                  "y": "2024",
                  "e": "International Championship (2)"
                }
              ]
            },
            {
              "rank": 2,
              "name": "赵心童",
              "span": "2021-2026",
              "wins": 6,
              "titles": [
                {
                  "y": "2021",
                  "e": "UK Championship"
                },
                {
                  "y": "2022",
                  "e": "German Masters"
                },
                {
                  "y": "2025",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2026",
                  "e": "World Grand Prix"
                },
                {
                  "y": "2026",
                  "e": "Players Championship"
                },
                {
                  "y": "2026",
                  "e": "Tour Championship"
                }
              ]
            },
            {
              "rank": 3,
              "name": "吴宜泽",
              "span": "2025-2026",
              "wins": 4,
              "titles": [
                {
                  "y": "2025",
                  "e": "International Championship"
                },
                {
                  "y": "2026",
                  "e": "World Snooker Championship"
                },
                {
                  "y": "2026",
                  "e": "Shenzhen Open"
                },
                {
                  "y": "2026",
                  "e": "Scottish Open"
                }
              ]
            },
            {
              "rank": 4,
              "name": "傅家俊",
              "region": "中国香港",
              "span": "2007-2016",
              "wins": 3,
              "titles": [
                {
                  "y": "2007",
                  "e": "Grand Prix"
                },
                {
                  "y": "2013",
                  "e": "Australian Goldfields Open"
                },
                {
                  "y": "2016",
                  "e": "Scottish Open"
                }
              ]
            },
            {
              "rank": 5,
              "name": "肖国栋",
              "span": "2024-2025",
              "wins": 2,
              "titles": [
                {
                  "y": "2024",
                  "e": "Wuhan Open"
                },
                {
                  "y": "2025",
                  "e": "Wuhan Open (2)"
                }
              ]
            },
            {
              "rank": 6,
              "name": "范争一",
              "span": "2022",
              "wins": 1,
              "titles": [
                {
                  "y": "2022",
                  "e": "European Masters"
                }
              ]
            },
            {
              "rank": 7,
              "name": "雷佩凡",
              "span": "2024",
              "wins": 1,
              "titles": [
                {
                  "y": "2024",
                  "e": "Scottish Open"
                }
              ]
            },
            {
              "rank": 8,
              "name": "梁文博",
              "span": "2016",
              "wins": 1,
              "titles": [
                {
                  "y": "2016",
                  "e": "English Open"
                }
              ]
            },
            {
              "rank": 9,
              "name": "颜丙涛",
              "span": "2019",
              "wins": 1,
              "titles": [
                {
                  "y": "2019",
                  "e": "Riga Masters"
                }
              ]
            },
            {
              "rank": 10,
              "name": "张安达",
              "span": "2023",
              "wins": 1,
              "titles": [
                {
                  "y": "2023",
                  "e": "International Championship"
                }
              ]
            }
          ],
          "compared": true
        }
      ]
    },
    "tennis": {
      "id": "tennis",
      "title": "网球",
      "status": "ok",
      "sections": [
        {
          "key": "atp",
          "title": "ATP 单打",
          "sub": "前 10",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "country",
              "label": "国家",
              "c": "country"
            },
            {
              "k": "points",
              "label": "积分",
              "c": "points"
            }
          ],
          "source": "https://www.tennisexplorer.com/ranking/atp-men/",
          "sourceLabel": "tennisexplorer · ATP 排名",
          "note": "ATP 官网对抓取返回 403，这里用 tennisexplorer 的排名镜像，积分口径与 ATP 一致。",
          "rows": [
            {
              "rank": 1,
              "name": "亚历山大·兹维列夫",
              "en": "Alexander Zverev",
              "country": "德国",
              "points": "10,350"
            },
            {
              "rank": 2,
              "name": "扬尼克·辛纳",
              "en": "Jannik Sinner",
              "country": "意大利",
              "points": "7,950"
            },
            {
              "rank": 3,
              "name": "卡洛斯·阿尔卡拉斯",
              "en": "Carlos Alcaraz",
              "country": "西班牙",
              "points": "7,600"
            },
            {
              "rank": 4,
              "name": "本·谢尔顿",
              "en": "Ben Shelton",
              "country": "美国",
              "points": "5,570"
            },
            {
              "rank": 5,
              "name": "丹尼尔·梅德韦杰夫",
              "en": "Daniil Medvedev",
              "country": "俄罗斯",
              "points": "4,220"
            },
            {
              "rank": 6,
              "name": "阿蒂尔·菲斯",
              "en": "Arthur Fils",
              "country": "法国",
              "points": "3,825"
            },
            {
              "rank": 7,
              "name": "弗拉维奥·科博利",
              "en": "Flavio Cobolli",
              "country": "意大利",
              "points": "3,680"
            },
            {
              "rank": 8,
              "name": "弗朗西斯·蒂亚福",
              "en": "Frances Tiafoe",
              "country": "美国",
              "points": "3,590"
            },
            {
              "rank": 9,
              "name": "泰勒·弗里茨",
              "en": "Taylor Fritz",
              "country": "美国",
              "points": "3,300"
            },
            {
              "rank": 10,
              "name": "拉斐尔·霍达尔",
              "en": "Rafael Jodar",
              "country": "西班牙",
              "points": "3,234"
            }
          ],
          "compared": true,
          "stale": true
        },
        {
          "key": "wta",
          "title": "WTA 单打",
          "sub": "前 10",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "country",
              "label": "国家",
              "c": "country"
            },
            {
              "k": "points",
              "label": "积分",
              "c": "points"
            }
          ],
          "source": "https://www.wtatennis.com/rankings/singles",
          "sourceLabel": "WTA 官方单打排名",
          "note": "直接取自 WTA 官网榜单。",
          "rows": [
            {
              "rank": 1,
              "name": "莱巴金娜",
              "en": "Elena Rybakina",
              "country": "哈萨克斯坦",
              "points": "8,099"
            },
            {
              "rank": 2,
              "name": "安德烈耶娃",
              "en": "Mirra Andreeva",
              "country": "俄罗斯",
              "points": "7,806"
            },
            {
              "rank": 3,
              "name": "萨巴伦卡",
              "en": "Aryna Sabalenka",
              "country": "白俄罗斯",
              "points": "6,685"
            },
            {
              "rank": 4,
              "name": "高芙",
              "en": "Coco Gauff",
              "country": "美国",
              "points": "6,163"
            },
            {
              "rank": 5,
              "name": "佩古拉",
              "en": "Jessica Pegula",
              "country": "美国",
              "points": "6,160"
            },
            {
              "rank": 6,
              "name": "斯维托丽娜",
              "en": "Elina Svitolina",
              "country": "乌克兰",
              "points": "5,921"
            },
            {
              "rank": 7,
              "name": "诺斯科娃",
              "en": "Linda Noskova",
              "country": "捷克",
              "points": "4,743"
            },
            {
              "rank": 8,
              "name": "穆霍娃",
              "en": "Karolina Muchova",
              "country": "捷克",
              "points": "4,665"
            },
            {
              "rank": 9,
              "name": "斯瓦泰克",
              "en": "Iga Swiatek",
              "country": "波兰",
              "points": "4,188"
            },
            {
              "rank": 10,
              "name": "科斯秋克",
              "en": "Marta Kostyuk",
              "country": "乌克兰",
              "points": "3,910"
            }
          ],
          "compared": true,
          "stale": true
        },
        {
          "key": "chn-atp",
          "title": "中国男子 · ATP 排名",
          "sub": "世界排名前 10 位中国球员",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "排名",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "points",
              "label": "积分",
              "c": "points"
            }
          ],
          "source": "https://www.tennisexplorer.com/ranking/atp-men/?country=china",
          "sourceLabel": "tennisexplorer · ATP 中国球员",
          "note": "按世界排名取中国球员前 10 位。ATP 官网对抓取返回 403，此处用 tennisexplorer 镜像。",
          "rows": [
            {
              "rank": 94,
              "name": "布云朝克特",
              "points": "646"
            },
            {
              "rank": 107,
              "name": "吴易昺",
              "points": "571"
            },
            {
              "rank": 160,
              "name": "张之臻",
              "points": "354"
            },
            {
              "rank": 239,
              "name": "商竣程",
              "points": "242"
            },
            {
              "rank": 275,
              "name": "周意",
              "points": "214"
            },
            {
              "rank": 290,
              "name": "孙发京",
              "points": "196"
            },
            {
              "rank": 365,
              "name": "崔杰",
              "points": "146"
            },
            {
              "rank": 576,
              "name": "特日格乐",
              "points": "72"
            },
            {
              "rank": 783,
              "name": "张天汇",
              "points": "38"
            },
            {
              "rank": 865,
              "name": "刘汉屹",
              "points": "30"
            }
          ],
          "compared": true,
          "stale": true
        },
        {
          "key": "chn-wta",
          "title": "中国女子 · WTA 排名",
          "sub": "世界排名前 10 位中国球员",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "排名",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "points",
              "label": "积分",
              "c": "points"
            }
          ],
          "source": "https://www.tennisexplorer.com/ranking/wta-women/?country=china",
          "sourceLabel": "tennisexplorer · WTA 中国球员",
          "note": "按世界排名取中国球员前 10 位。",
          "rows": [
            {
              "rank": 22,
              "name": "郑钦文",
              "points": "2,017"
            },
            {
              "rank": 38,
              "name": "王欣瑜",
              "points": "1,288"
            },
            {
              "rank": 82,
              "name": "王曦雨",
              "points": "868"
            },
            {
              "rank": 95,
              "name": "张帅",
              "points": "791"
            },
            {
              "rank": 146,
              "name": "施晗",
              "points": "531"
            },
            {
              "rank": 168,
              "name": "袁悦",
              "points": "449"
            },
            {
              "rank": 203,
              "name": "白卓璇",
              "points": "374"
            },
            {
              "rank": 208,
              "name": "马烨欣",
              "points": "371"
            },
            {
              "rank": 214,
              "name": "郭涵煜",
              "points": "361"
            },
            {
              "rank": 217,
              "name": "尤晓迪",
              "points": "360"
            }
          ],
          "compared": true,
          "stale": true
        },
        {
          "key": "chn-career",
          "title": "中国球员 · 生涯奖金",
          "sub": "男女合并 · 前 10",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "points",
              "label": "奖金",
              "c": "points"
            }
          ],
          "source": "https://wtafiles.wtatennis.com/pdf/rankings/All_Career_Prize_Money.pdf",
          "sourceLabel": "WTA · All Career Prize Money（女子）+ 维基百科（男子）",
          "note": "女子取自 WTA 官方生涯奖金全名单；男子因 ATP 无对应公开 PDF，取自维基百科球员页。含退役球员。",
          "rows": [
            {
              "rank": 1,
              "name": "李娜",
              "points": "$16,709,074"
            },
            {
              "rank": 2,
              "name": "张帅",
              "points": "$14,120,022"
            },
            {
              "rank": 3,
              "name": "郑钦文",
              "points": "$12,415,645"
            },
            {
              "rank": 4,
              "name": "彭帅",
              "points": "$9,617,653"
            },
            {
              "rank": 5,
              "name": "郑洁",
              "points": "$6,157,773"
            },
            {
              "rank": 6,
              "name": "王欣瑜",
              "points": "$6,081,852"
            },
            {
              "rank": 7,
              "name": "王蔷",
              "points": "$5,578,040"
            },
            {
              "rank": 8,
              "name": "郑赛赛",
              "points": "$4,713,887"
            },
            {
              "rank": 9,
              "name": "朱琳",
              "points": "$4,273,204"
            },
            {
              "rank": 10,
              "name": "徐一璠",
              "points": "$4,229,410"
            }
          ],
          "compared": true,
          "stale": true
        },
        {
          "key": "chn-season",
          "title": "中国球员 · 赛季奖金",
          "sub": "女子 · 2026 · 前 10",
          "wide": false,
          "columns": [
            {
              "k": "rank",
              "label": "名次",
              "c": "rank"
            },
            {
              "k": "name",
              "label": "球员",
              "c": "player"
            },
            {
              "k": "points",
              "label": "奖金",
              "c": "points"
            }
          ],
          "source": "https://wtafiles.wtatennis.com/pdf/rankings/All_YTD_Prize_Money.pdf",
          "sourceLabel": "WTA · All YTD Prize Money",
          "note": "赛季累计奖金，单打+双打+混双合计。男子部分因 ATP 官网封锁、无可用来源，本表只列女子。部分球员暂无可靠中文译名，暂用拼音。",
          "rows": [
            {
              "rank": 1,
              "name": "郑钦文",
              "points": "$2,490,893"
            },
            {
              "rank": 2,
              "name": "张帅",
              "points": "$2,216,355"
            },
            {
              "rank": 3,
              "name": "王欣瑜",
              "points": "$1,427,049"
            },
            {
              "rank": 4,
              "name": "郭涵煜",
              "points": "$1,134,751"
            },
            {
              "rank": 5,
              "name": "王曦雨",
              "points": "$725,732"
            },
            {
              "rank": 6,
              "name": "蒋欣玗",
              "points": "$452,650"
            },
            {
              "rank": 7,
              "name": "徐一璠",
              "points": "$431,519"
            },
            {
              "rank": 8,
              "name": "袁悦",
              "points": "$384,397"
            },
            {
              "rank": 9,
              "name": "朱琳",
              "points": "$301,570"
            },
            {
              "rank": 10,
              "name": "白卓璇",
              "points": "$239,698"
            }
          ],
          "compared": true,
          "stale": true
        }
      ]
    }
  }
};
