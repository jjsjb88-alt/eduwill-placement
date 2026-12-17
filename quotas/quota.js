import '../academy/major-labels.js?v=20261216';
import {departmentMatcher} from '../department-search.js';
import {account,login,logout,quotaAdmin,quotaGuide,quotaExcerpt,publishQuota} from '../application-store.js';
import {gachonTrend,change,seatText} from './trend.js';

import {selection2027} from './selection.js?v=20261217-pools';

const $=id=>document.getElementById(id);
const gachon='가천대학교', kau='한국항공대학교', swu='서울여자대학교', sookmyung='숙명여자대학교', konkuk='건국대학교', kyonggi='경기대학교', kookmin='국민대학교', ewha='이화여자대학교';
const kookminSource='https://admission.kookmin.ac.kr/datafiles/contents/2027_%ED%8E%B8%EC%9E%85%ED%95%99_%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf';
const gachonSource='https://admission.gachon.ac.kr/upload/BBS0021/20261123093522349J3D.PDF';
const gachonHash='47830bd8d1b0f40e152ea6d6e8df00daa13e319d36817f2fb4a802d6194be434';
const verified={
  '한성대학교':{file:'hansung-2027',pages:[3,6,33],source:'https://www.kimyoung.co.kr/data1/data_sub2_view.asp?idx=254595',notice:'https://enter.hansung.ac.kr/'},
  '상명대학교(서울)':{file:'smu-seoul-2027',pages:[12,13],hash:'8b95255ef06baacb2a9fefacfe57aefd32247c1bd8c56429ad08ff5c395308aa3',source:'https://admission.smu.ac.kr/_seoul/board/bbs.html?bbsid=seoul_notice&bltn_seq=62518&ctg_cd=pyunip&keyword=2027&mode=view&page=1&skey=',notice:'https://admission.smu.ac.kr/_seoul/board/bbs.html?bbsid=seoul_notice&bltn_seq=62518&ctg_cd=pyunip&keyword=2027&mode=view&page=1&skey='},
  '상명대학교(천안)':{file:'smu-cheonan-2027',pages:[11,12],hash:'afb440c2e10422420b8283deb7e64dafb89482c8d28a5377474f65466c3d6975',source:'https://admission.smu.ac.kr/_cheonan/board/bbs.html?bbsid=chunan_notice&bltn_seq=62521&ctg_cd=pyunip&mode=view',notice:'https://admission.smu.ac.kr/_cheonan/board/bbs.html?bbsid=chunan_notice&bltn_seq=62521&ctg_cd=pyunip&mode=view'},
  '성균관대학교':{file:'skku-2027',pages:[9],hash:'5a69505af0cedf8f32f8289346dc48d4932d8edf92a2755ed626dd0707e67660',source:'https://admission.skku.edu/upload/guide/20261208154117H533P6.pdf',notice:'https://admission.skku.edu/upload/guide/20261208154117H533P6.pdf#page=7'},
  '덕성여자대학교':{file:'duksung-2027',pages:[5],hash:'ae0e6a4ec359f520e1bbb82bf4a7f8eb426c7e98dcfb325bcbb78101e11f09e7',source:'https://enter.duksung.ac.kr/upload_data/mojib/20261207170438_33.pdf',notice:'https://enter.duksung.ac.kr/upload_data/mojib/20261207170438_33.pdf#page=6'},
  '명지대학교':{"file":"myongji-2027","pages":[3,4],"hash":"dcf432f78fe394f761181599e1bcc6708bdbc51ad1deecab90cd20b8ca634605","source":"https://iphak.mju.ac.kr/pages/?b=B_1_1&bn=30976&cate=%ED%8E%B8%EC%9E%85%ED%95%99&m=read&p=25","notice":"https://iphak.mju.ac.kr/pages/?b=B_1_1&bn=30976&cate=%ED%8E%B8%EC%9E%85%ED%95%99&m=read&p=25"},
  '삼육대학교':{"file":"syu-2027","pages":[11],"hash":"f2859b9ed25e940f1a700fe51e5401877d14ebc1f8f8922d940f960be1537b17","source":"https://ipsi.syu.ac.kr/","notice":"https://ipsi.syu.ac.kr/"},
  '서울과학기술대학교':{"file":"seoultech-2027","pages":[4],"hash":"69e9055a2436c97a1e90b9022c5eb9ccfb3b61b6d76dcd71a905aa19b33c771c","source":"https://admission.seoultech.ac.kr/","notice":"https://admission.seoultech.ac.kr/"},
  '한국외국어대학교':{file:'hufs-2027',pages:[5,6],hash:'a25ae9a000c0cce8623b6717987a4b2642aafbc7e9b5045dc889a6203666a1b2',source:'https://adms.hufs.ac.kr/cms/FrCon/index.do?MENU_ID=230',notice:'https://adms.hufs.ac.kr/cms/FrCon/index.do?MENU_ID=230'},
  [swu]:{"file":"swu-2027","pages":[5],"hash":"36fc09bbddb67689b93d56bf5bde7a742dad360b07e21fb9ab3962d5940c054f","source":"https://admission.swu.ac.kr/bbs/board.php?bo_table=flashpaper&sca=%ED%8E%B8%EC%9E%85%ED%95%99&sub_ck=1","notice":"https://admission.swu.ac.kr/bbs/board.php?bo_table=notice&sca=%ED%8E%B8%EC%9E%85%ED%95%99&wr_id=29302"},
  "중앙대학교":{"file":"cau-2027","pages":[6,7],"hash":"d6eecef3ead66c5aa454c1bb142237013ef56fdea099ba5a5b625c66c7a2076d","source":"https://admission.cau.ac.kr/file/pdfDown.pdf?ofn=%EC%A4%91%EC%95%99%EB%8C%80%ED%95%99%EA%B5%90_2027%ED%95%99%EB%85%84%EB%8F%84+%ED%8E%B8%EC%9E%85%ED%95%99+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95%28%EB%94%94%EC%9E%90%EC%9D%B8%29_1130_VF.pdf&sfn=20261203024812477_1265875424a9472ebc41b53b796065f7.pdf","notice":"https://admission.cau.ac.kr/file/pdfDown.pdf?ofn=%EC%A4%91%EC%95%99%EB%8C%80%ED%95%99%EA%B5%90_2027%ED%95%99%EB%85%84%EB%8F%84+%ED%8E%B8%EC%9E%85%ED%95%99+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95%28%EB%94%94%EC%9E%90%EC%9D%B8%29_1130_VF.pdf&sfn=20261203024812477_1265875424a9472ebc41b53b796065f7.pdf#page=10"},
  "한국공학대학교":{"file":"tuk-2027","pages":[17],"hash":"09ee1b5476bb011518addf04e055963a8b809feae96e883417f3cfd0de4e29d5","source":"https://iphak.tukorea.ac.kr/bbs/fileview.php?bbsid=guide&file_seq=2050&save_file_nm=guide_20261203095138_b8efe5a4a5a11931.pdf","notice":"https://iphak.tukorea.ac.kr/bbs/fileview.php?bbsid=guide&file_seq=2050&save_file_nm=guide_20261203095138_b8efe5a4a5a11931.pdf#page=18"},
  "동국대학교":{"file":"dgu-2027","pages":[6,7],"hash":"a6cfb9e104801d28c1b00e8c5b31e5402fa4a5e52cba18dc17cd7404fe23ce2c","source":"https://ipsi.dongguk.edu/upload/file/20261203162101DQKXT8.PDF","notice":"https://ipsi.dongguk.edu/upload/file/20261203162101DQKXT8.PDF#page=5"},
  "한양대학교":{"file":"hanyang-2027","pages":[5],"hash":"616f83ff897eee7810f2d0ab4a70e20f56da123504c004c03bf61e528a2fc213","source":"https://go.hanyang.ac.kr/file/download.do?menu=mojib&file_no=541&type=pdf","notice":"https://go.hanyang.ac.kr/file/download.do?menu=mojib&file_no=541&type=pdf#page=4"},
  "서강대학교":{"file":"sogang-2027","pages":[3],"hash":"0817931d229fa5bd634ea9238a284634877f509c54333452bf65e00790f4499d","source":"https://admission3.sogang.ac.kr/upload/GUIDES/20261201171420FV522U.pdf","notice":"https://admission3.sogang.ac.kr/upload/GUIDES/20261201171420FV522U.pdf#page=4"},
  "고려대학교(서울)":{"file":"kor-2027","pages":[3,4],"hash":"30c9f52864e974b0b201f0ef5a4ed55c19787f90623c76408307dc4f09c7cc7e","source":"https://oku.korea.ac.kr/attach/202612/1796257284866_0.pdf","notice":"https://oku.korea.ac.kr/attach/202612/1796257284866_0.pdf#page=5"},
  "단국대학교(천안)":{"file":"dku-che-2027","pages":[26,27,28],"hash":"f9e8178578d5417ea35c2b823308e82441227be9323128851870034718fb631d","source":"https://ipsi.dankook.ac.kr/bbs/fileview.php?bbsid=che_paper&file_seq=6984","notice":"https://ipsi.dankook.ac.kr/bbs/fileview.php?bbsid=che_paper&file_seq=6984#page=23"},
  "아주대학교":{"file":"aju-2027","pages":[12],"hash":"eead575c41617d1263dfc5f68ebc77ebba1c2091aacebb644caa65cfe2e23027","source":"https://www.iajou.ac.kr/_common/new_download_file.php?menu=mojib&m_no=82&field=m_pdf","notice":"https://www.iajou.ac.kr/_common/new_download_file.php?menu=mojib&m_no=82&field=m_pdf#page=7"},
  '세종대학교':{file:'sejong-2027',pages:[4],hash:'90a13aa94be7b499860ee2ee90f6c8d4b2824f0f7e693bee217fcf20be2cdc6a',source:"https://ipsi.sejong.ac.kr/ipsi/transfer/notice.do?articleNo=2801&attachNo=2892&mode=download",notice:"https://ipsi.sejong.ac.kr/ipsi/transfer/notice.do?articleNo=2801&attachNo=2892&mode=download#page=3"},
  '경희대학교':{file:'khu-2027',pages:[12, 13],hash:'1c84c954e02e8c9b7183a3da8b3eeb9b55e12dae44b0aebf050aa7df66e3f493',source:"https://iphak.khu.ac.kr/file/download.do?ofn=2027%ED%95%99%EB%85%84%EB%8F%84+%EA%B2%BD%ED%9D%AC%EB%8C%80%ED%95%99%EA%B5%90+%ED%8E%B8%EC%9E%85%ED%95%99+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95_fv.pdf&sfn=20261202024124441_2027%ED%95%99%EB%85%84%EB%8F%84+%EA%B2%BD%ED%9D%AC%EB%8C%80%ED%95%99%EA%B5%90+%ED%8E%B8%EC%9E%85%ED%95%99+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95_fv.pdf",notice:"https://iphak.khu.ac.kr/file/download.do?ofn=2027%ED%95%99%EB%85%84%EB%8F%84+%EA%B2%BD%ED%9D%AC%EB%8C%80%ED%95%99%EA%B5%90+%ED%8E%B8%EC%9E%85%ED%95%99+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95_fv.pdf&sfn=20261202024124441_2027%ED%95%99%EB%85%84%EB%8F%84+%EA%B2%BD%ED%9D%AC%EB%8C%80%ED%95%99%EA%B5%90+%ED%8E%B8%EC%9E%85%ED%95%99+%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95_fv.pdf#page=5"},
  '인하대학교':{file:'inha-2027',pages:[6, 7],hash:'710d141ee89ec1866ba80edf5cb583f33f5b46630970d6506b8d1360426bc5c4',
    source:"https://admission.inha.ac.kr/ajaxfile/FR_SVC/FileDownload.do?FILE_ORG_NM=2027%ED%95%99%EB%85%84%EB%8F%84%20%EC%9D%B8%ED%95%98%EB%8C%80%ED%95%99%EA%B5%90%20%ED%8E%B8%EC%9E%85%ED%95%99%20%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf&FILE_NM=202611/1796026267889_0.pdf",notice:"https://admission.inha.ac.kr/ajaxfile/FR_SVC/FileDownload.do?FILE_ORG_NM=2027%ED%95%99%EB%85%84%EB%8F%84%20%EC%9D%B8%ED%95%98%EB%8C%80%ED%95%99%EA%B5%90%20%ED%8E%B8%EC%9E%85%ED%95%99%20%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf&FILE_NM=202611/1796026267889_0.pdf#page=4"},
  '홍익대학교':{file:'hongik-2027',pages:[9, 10],hash:'bc4ead3ce7fd65412282adeb2e91ad08edc42e8532e9c1126d0356da9a2d8308',
    source:"https://www.hongik.ac.kr/kr/admission/recruitment-transfer.do?articleNo=160942&attachNo=94405&mode=download",notice:"https://www.hongik.ac.kr/kr/admission/recruitment-transfer.do?articleNo=160942&attachNo=94405&mode=download#page=8"},
  '수원대학교':{file:'suwon-2027',pages:[14, 15],hash:'229b5408e60821395b95101615e87c8f3b6d69b3ca66e63ee53e869e128b6ab6',
    source:"https://ipsi.suwon.ac.kr/upload_data/guide/1796091068_7491.pdf",notice:"https://ipsi.suwon.ac.kr/board/notice/read/6359"},
  '연세대학교(서울)':{file:'yonsei-2027',pages:[10, 11],hash:'7bc0d466e0d58d394ac5fbcde2cc77ad4231df790c7492e3f54ca8975a527ffa',
    source:"https://admission.yonsei.ac.kr/seoul/upload/guide/20261127110713ZQ7EE9.PDF",notice:"https://admission.yonsei.ac.kr/seoul/upload/guide/20261127110713ZQ7EE9.PDF#page=7"},
  '숭실대학교':{file:'ssu-2027',pages:[6],hash:'3edd77b9ee2d72dbd99daa2d58e9c518aba9f509d72dbd92e86ea056a872daad',
    source:"https://iphak.ssu.ac.kr/upload/SSU%281%29_261201143032.pdf",notice:"https://iphak.ssu.ac.kr/upload/SSU%281%29_261201143032.pdf#page=7"},
  '동덕여자대학교':{file:'ddu-2027',pages:[5],hash:'b987d1f6f5c8829a424c05b1c5830ca36c4a46485ad457a85111af6f65404122',
    source:"https://ipsi.dongduk.ac.kr/afile/fileDownload/D6smn",notice:"https://ipsi.dongduk.ac.kr/ipsi/contents/admhelper-notice.do?id=92473&schM=view"},
  '광운대학교':{file:'kw-2027',pages:[3],hash:'51d5eea4990314bdf67f12e90810a234efc84f475e1e6cd4a7f63783dcc204d8',
    source:"https://iphak.jcoresystem.kr/upload_data/mojib/20261201112137_70.pdf",notice:"https://iphak.jcoresystem.kr/upload_data/mojib/20261201112137_70.pdf#page=4"},
  '가톨릭대학교':{file:'cuk-2027',pages:[5],hash:'39d94e40c7fccc6fc309d9bdbb80a11670a66485680c0ee9c3497cd54baf4a82',
    source:"https://ipsi.catholic.ac.kr/file/download.do?sfn=20261201091631216_2027%ed%95%99%eb%85%84%eb%8f%84+%ea%b0%80%ed%86%a8%eb%a6%ad%eb%8c%80%ed%95%99%ea%b5%90+%ed%8e%b8%ec%9e%85%ed%95%99+%eb%aa%a8%ec%a7%91%ec%9a%94%ea%b0%95_%ea%b2%8c%ec%8b%9c%ec%9a%a9(%ec%b5%9c%ec%a2%85).pdf&ofn=2027%ed%95%99%eb%85%84%eb%8f%84+%ea%b0%80%ed%86%a8%eb%a6%ad%eb%8c%80%ed%95%99%ea%b5%90+%ed%8e%b8%ec%9e%85%ed%95%99+%eb%aa%a8%ec%a7%91%ec%9a%94%ea%b0%95_%ea%b2%8c%ec%8b%9c%ec%9a%a9(%ec%b5%9c%ec%a2%85).pdf",notice:"https://ipsi.catholic.ac.kr/file/download.do?sfn=20261201091631216_2027%ed%95%99%eb%85%84%eb%8f%84+%ea%b0%80%ed%86%a8%eb%a6%ad%eb%8c%80%ed%95%99%ea%b5%90+%ed%8e%b8%ec%9e%85%ed%95%99+%eb%aa%a8%ec%a7%91%ec%9a%94%ea%b0%95_%ea%b2%8c%ec%8b%9c%ec%9a%a9(%ec%b5%9c%ec%a2%85).pdf&ofn=2027%ed%95%99%eb%85%84%eb%8f%84+%ea%b0%80%ed%86%a8%eb%a6%ad%eb%8c%80%ed%95%99%ea%b5%90+%ed%8e%b8%ec%9e%85%ed%95%99+%eb%aa%a8%ec%a7%91%ec%9a%94%ea%b0%95_%ea%b2%8c%ec%8b%9c%ec%9a%a9(%ec%b5%9c%ec%a2%85).pdf#page=4"},
  '단국대학교(죽전)':{file:'dku-2027',pages:[25, 26, 27],hash:'9d9f21775844a6ba1ab158dbc07991b74329a380f7e7897c22f645f94503cf9d',
    source:"https://ipsi.dankook.ac.kr/bbs/fileview.php?bbsid=juk_paper&file_seq=6967",notice:"https://ipsi.dankook.ac.kr/bbs/fileview.php?bbsid=juk_paper&file_seq=6967#page=23"},
  '서울시립대학교':{file:'uos-2027',pages:[3],hash:'e6716955ca41e36ff9026fabf581c4a0eae151b79eb7e7d0bb3f4d58a211e535',
    source:"https://file.uos.ac.kr/upload/admission/2027%ED%95%99%EB%85%84%EB%8F%84%20%EC%84%9C%EC%9A%B8%EC%8B%9C%EB%A6%BD%EB%8C%80%20%ED%8E%B8%EC%9E%85%ED%95%99%20%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf",notice:"https://file.uos.ac.kr/upload/admission/2027%ED%95%99%EB%85%84%EB%8F%84%20%EC%84%9C%EC%9A%B8%EC%8B%9C%EB%A6%BD%EB%8C%80%20%ED%8E%B8%EC%9E%85%ED%95%99%20%EB%AA%A8%EC%A7%91%EC%9A%94%EA%B0%95.pdf#page=4"},
  [gachon]:{file:'gachon-2027',page:4,hash:gachonHash,source:gachonSource},
  [kau]:{file:'kau-2027',page:6,hash:'6b0b37bccec87047e6b3a388a9c60da95024a841023634d10bbbc4219b3a496a',source:'https://ibhak.kau.ac.kr/upload/GUIDES/20261123145318001.pdf'},
  [sookmyung]:{file:'sookmyung-2027',pages:[3],hash:'b70486bc5b9b25ef81d1249347caa643d626cf9bac539fd845852e01ca635bf0',
    source:'https://admission.sookmyung.ac.kr/upload/BBS0021/20261124144821PWSYKA.PDF',
    notice:'https://admission.sookmyung.ac.kr/admission/html/transfer/noticeView.asp?p_board_idx=54732'},
  [konkuk]:{file:'konkuk-2027',pages:[3,4],hash:'0482e639501a521f59fb5be31561d9074e4600b5a37cf66a452b53731b3a45e5',
    source:'https://admission.konkuk.ac.kr/bbs/admission/6282/1231335/download.do',
    notice:'https://admission.konkuk.ac.kr/bbs/admission/6282/1212887/artclView.do'},
  [kyonggi]:{file:'kyonggi-2027',pages:[5,6],hash:'d29d9e9fcaae247a6a0123a061b9730699dfb78e1e737b8f0e1305ae50e30bfe',
    source:'https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4058&BOARD_SEQ=3&CONTENTS_NO=3&MENU_ID=280&SITE_NO=2',
    notice:'https://enter.kyonggi.ac.kr/cms/FR_BBS_CON/BoardView.do?BBS_SEQ=4387&BOARD_SEQ=1&CONTENTS_NO=3&MENU_ID=210&SITE_NO=2'},
  [kookmin]:{file:'kookmin-2027',pages:[4,5],hash:'175baf847f973fabc93a1b80b413ec41a14515744558ce5101e1ff8ed6b92465',
    source:kookminSource,notice:kookminSource+'#page=6'},
  [ewha]:{file:'ewha-2027',pages:[3,4],hash:'c66e784356b8e292ddc4ece2e5cc19eb7bea76e17405504b57c02c74a7a4290b',
    source:'https://admission.ewha.ac.kr/upload/GUIDES/20261125164435DWJL58.pdf',notice:'https://admission.ewha.ac.kr/upload/GUIDES/20261125164435DWJL58.pdf#page=5'}
};
const schedules={
  "가천대학교": {
    "source": "https://admission.gachon.ac.kr/upload/BBS0021/20261123093522349J3D.PDF#page=5",
    "rows": [
      [
        "원서접수",
        "2026. 12. 2. 09:00 ~ 12. 4. 18:00"
      ],
      [
        "온라인 서류제출",
        "2026. 12. 2. ~ 2027. 1. 22. 13:00"
      ],
      [
        "필기·면접 고사장 확인",
        "2026. 12. 18."
      ],
      [
        "필기고사",
        "2026. 12. 28."
      ],
      [
        "면접고사",
        "2027. 1. 20."
      ],
      [
        "최초합격자 발표",
        "2027. 2. 6."
      ],
      [
        "최초합격자 등록",
        "2027. 2. 9. ~ 2. 11. 16:00"
      ],
      [
        "충원합격자 발표 및 등록",
        "2027. 2. 11. ~ 2. 19."
      ]
    ]
  },
  "한국항공대학교": {
    "source": "https://ibhak.kau.ac.kr/upload/GUIDES/20261123145318001.pdf#page=7",
    "rows": [
      [
        "원서접수",
        "2026. 12. 1. 09:00 ~ 12. 4. 18:00"
      ],
      [
        "고사장 발표",
        "2026. 12. 9."
      ],
      [
        "필기고사",
        "2026. 12. 12. · 영어·수학 10:00~11:40(09:30 입실), 영어 15:00~16:00(14:30 입실)"
      ],
      [
        "온라인 서류제출",
        "2027. 1. 8. ~ 1. 19. 16:00 · 최종합격자는 입학 전 원본 제출"
      ],
      [
        "군위탁 면접",
        "2027. 1. 19. · 군위탁만 해당"
      ],
      [
        "최초합격자 발표",
        "2027. 2. 4."
      ],
      [
        "최초합격자 등록",
        "2027. 2. 10. ~ 2. 12. 14:00"
      ],
      [
        "1차 충원 발표·등록",
        "2027. 2. 12. 22:00 발표 · 2. 15. 13:00 등록 마감"
      ],
      [
        "2차 충원 발표·등록",
        "2027. 2. 15. 22:00 발표 · 2. 16. 13:00 등록 마감"
      ],
      [
        "3차 충원 발표·등록",
        "2027. 2. 16. 22:00 발표 · 2. 17. 13:00 등록 마감"
      ],
      [
        "미등록 충원 개별 통보",
        "2027. 2. 17. ~ 2. 18. 18:00"
      ],
      [
        "충원 최종 등록",
        "2027. 2. 19. 12:00까지"
      ]
    ]
  }
};
const notes=document.querySelector('#textTable p'), gachonNotes=notes.textContent;
const swuSource='https://admission.swu.ac.kr/bbs/board.php?bo_table=flashpaper&sca=%ED%8E%B8%EC%9E%85%ED%95%99&sub_ck=1';
const schoolName=s=>({한성대:'한성대학교',상명대:'상명대학교(서울)',상명대학교:'상명대학교(서울)','상명대(서울)':'상명대학교(서울)','상명대(천안)':'상명대학교(천안)',성균관대:'성균관대학교',성대:'성균관대학교',덕성여대:'덕성여자대학교',"명지대":"명지대학교","명지대(서울)":"명지대학교","명지대(용인)":"명지대학교","명지대(인문)":"명지대학교","명지대(자연)":"명지대학교","명지대학교(서울)":"명지대학교","명지대학교(용인)":"명지대학교","삼육대":"삼육대학교","서울과기대":"서울과학기술대학교","서울과학기술대":"서울과학기술대학교",외대:'한국외국어대학교',한국외대:'한국외국어대학교','한국외대(서울)':'한국외국어대학교','한국외대(글로벌)':'한국외국어대학교','한국외국어대학교(서울)':'한국외국어대학교','한국외국어대학교(글로벌)':'한국외국어대학교',가천대:gachon,서울여대:swu,항공대:kau,한국항공대:kau,수원대:'수원대학교',
  숙대:sookmyung,숙명대:sookmyung,숙명여대:sookmyung,건국대:konkuk,'건국대(서울)':konkuk,'건국대학교(서울)':konkuk,
  한양대:'한양대학교','한양대(서울)':'한양대학교','한양대학교(서울)':'한양대학교',서강대:'서강대학교',고려대:'고려대학교(서울)','고려대(서울)':'고려대학교(서울)',고려대학교:'고려대학교(서울)',아주대:'아주대학교','단국대(천안)':'단국대학교(천안)',중앙대:'중앙대학교','중앙대(서울)':'중앙대학교','중앙대(다빈치)':'중앙대학교',한국공학대:'한국공학대학교',산기대:'한국공학대학교',동국대:'동국대학교','동국대(서울)':'동국대학교','동국대학교(서울)':'동국대학교',경기대:kyonggi,'경기대(수원)':kyonggi,'경기대(서울)':kyonggi,국민대:kookmin,이화여대:ewha,이대:ewha,'광운대':'광운대학교','가톨릭대':'가톨릭대학교','단국대(죽전)':'단국대학교(죽전)','서울시립대':'서울시립대학교','단국대':'단국대학교(죽전)','단국대학교':'단국대학교(죽전)','단국대죽전':'단국대학교(죽전)',시립대:'서울시립대학교','숭실대':'숭실대학교','동덕여대':'동덕여자대학교','인하대':'인하대학교','홍익대':'홍익대학교','연세대':'연세대학교(서울)','홍익대(서울)':'홍익대학교','홍익대(세종)':'홍익대학교','홍익대학교(서울)':'홍익대학교','홍익대학교(세종)':'홍익대학교','연세대(서울)':'연세대학교(서울)','연세대학교':'연세대학교(서울)',세종대:'세종대학교',경희대:'경희대학교','경희대(서울)':'경희대학교','경희대(국제)':'경희대학교','경희대학교(서울)':'경희대학교','경희대학교(국제)':'경희대학교'}[s] || s);
function schoolValue(raw){
  const value=schoolName(raw.normalize('NFKC').trim().replace(/\s+/g,''));
  if(typeof value!=='string'||!value||value.length>80||/[\/\x00-\x1f]/.test(value)||/^\.\.?$/.test(value))throw Error('학교 이름을 확인해 주세요.');
  return value;
}
function officialUrl(raw){
  let url;
  try{url=new URL(raw);}catch{}
  if(url?.protocol!=='https:'||url.username||url.password)throw Error('입학처의 https 원문 주소를 입력해 주세요.');
  return url.href;
}
async function hash(bytes){
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
}
let lookupId=0, publicUrl='', previewUrl='', fileUrl='', editId=0, draft=null;
function clearPublic(){
  $('trendPanel').hidden=true;
  $('result').hidden=$('original').hidden=$('publishedPdf').hidden=$('excerptLink').hidden=$('textTable').hidden=true;
  $('publishedPdf').removeAttribute('src');$('textTable').open=false;$('feedback').replaceChildren();
  if(publicUrl)URL.revokeObjectURL(publicUrl);
  publicUrl='';
}
function showSource(school,pages,url){
  $('result').hidden=false;$('schoolTitle').textContent=school;
  $('pageLabel').textContent='2027학년도 모집요강 · PDF '+pages.join(', ')+'쪽';
  $('official').href=officialUrl(url);
}
function tableRow(cells,heading=false){
  const tr=document.createElement('tr');
  cells.forEach((value,i)=>{
    const cell=document.createElement(heading||i===0?'th':'td');
    if(heading||i===0)cell.scope=heading?'col':'row';
    cell.textContent=value??'';tr.append(cell);
  });
  return tr;
}
function showUnit(cell,unit,suffix=''){
  cell.textContent=unit.name+suffix;
  for(const text of unit.tags){
    const tag=document.createElement('span');
    tag.className=text.includes('필수')?'unit-tag required':'unit-tag';
    tag.textContent=text;
    cell.append(tag);
  }
}
function showSchedule(school,source,rows){
  $('scheduleTitle').textContent=school+' 2027학년도 전형일정';
  $('scheduleSource').href=officialUrl(source);
  $('scheduleRows').replaceChildren(...rows.map(row=>tableRow(row)));
  $('schedule').hidden=false;
}
function filterMajors(){
  const matches=departmentMatcher($('major-query').value);
  let count=0;
  for(const row of $('seats').rows){
    row.hidden=!matches(row.cells[0].textContent);
    if(!row.hidden)count++;
  }
  $('major-count').textContent=count?'모집단위 '+count+'개':'일치하는 모집단위가 없습니다.';
  $('totals').hidden=!!$('major-query').value.trim();
  $('textTable').querySelector('.scroll').scrollTop=0;
}
$('major-query').oninput=filterMajors;
async function showVerified(id,school,guide){
  const res=await fetch(guide.file+'.json');
  if(!res.ok)throw Error('검증한 모집표를 열 수 없습니다.');
  const data=await res.json();
  if(id!==lookupId)return;
  const pages=guide.pages??[guide.page];
  showSource(school,pages,guide.source+'#page='+pages[0]);
  $('labels').replaceChildren(tableRow(['모집단위',...data.headers],true));
  const slug=guide.file.replace(/-2027$/,'');
  $('seats').replaceChildren(...data.rows.map((row,index)=>{
    const tr=tableRow(row), majors=data.majors?.[row[0]];
    showUnit(tr.firstChild,admissionLabels.describe(school.replace(/대학교$/,'대'),row[0],2027));
    data.headers.forEach((header,i)=>{
      if(header.endsWith(' 최대')){
        const track=header.split(' ')[0];
        const rule=data.counseling?.[index]?.[track==='일반'?0:1]||
          (slug==='ewha'&&row[i+1]?{label:'최대',seats:row[i+1]}:null);
        if(rule?.label?.includes('최대')){
          const {selection,pool,limit}=selection2027(data,slug,row,track,rule);
          tr.cells[i+1].textContent=limit;
          const label=document.createElement('small');
          label.textContent=track+' '+selection+(pool?' · '+pool:'');
          tr.firstChild.append(label);
        }else if(rule?.seats&&row[i+1]===rule.seats)tr.cells[i+1].textContent='개별 상한 '+rule.seats+'명';
      }
      if(row[i+1]!=='○')return;
      if(school===konkuk&&header.endsWith('우선선발'))tr.cells[i+1].textContent='우선선발 실시';
      if(school===kookmin&&header.endsWith('위탁'))tr.cells[i+1].textContent='선발 가능';
    });
    if(majors){
      const small=document.createElement('small');small.textContent=majors.join(' · ');tr.firstChild.append(small);
    }
    return tr;
  }));
  $('totals').replaceChildren(tableRow(['합계',...data.totals]));
  $('major-query').value='';
  filterMajors();
  $('feedback').textContent='입학처 모집요강 원문 대조본';
  if(data.schedule){
    showSchedule(school,data.scheduleSource||guide.notice,data.schedule);
    $('scheduleSource').textContent=data.scheduleSource?'입학처 필답시험 일정 공지 ↗':'입학처 모집요강 ↗';
    notes.textContent=(data.headers.some(h=>h.endsWith(' 최대'))?'같은 공동 인원은 한 번만 셉니다. 최대 인원은 해당 모집단위에서 뽑을 수 있는 상한입니다. ':'')+admissionLabels.note(data.notes);
    $('publishedPdf').after($('textTable'));
    $('textTable').hidden=false;
    $('textTable').open=true;
    return;
  }
  $('original').hidden=$('textTable').hidden=$('excerptLink').hidden=false;
  $('original').src=$('excerptLink').href=guide.file+'-p'+guide.page+'.png';
  $('original').alt='2027학년도 '+school+' 모집요강 PDF '+guide.page+'쪽 모집인원표';
  $('gachonComparison').hidden=school!==gachon;
  $('kauComparison').hidden=school!==kau;
  notes.textContent=school===gachon?gachonNotes:'단과대학 인원은 해당 세부전공 전체의 공동 모집인원입니다. 빈칸은 원문 미기재입니다. 전공 선택 범위와 항공운항학과 등 제외 조건은 아래 원문에서 확인할 수 있습니다.';
  $('trendPanel').before($('textTable'));$('textTable').open=true;
  if(school===kau){
    showTotals(data.headers.slice(0,-1),data.previousTotals,data.totals.slice(0,-1));
    $('trendPanel').hidden=false;return;
  }
  gachonTrend().then(data=>{
    if(id===lookupId&&!$('original').hidden)showTrend(data);
  }).catch(()=>{
    if(id===lookupId&&!$('original').hidden)$('feedback').textContent+=' · 연도 비교표를 불러오지 못했습니다.';
  });
}
function showTotals(headers,before,after){
  $('trackTrend').replaceChildren(...headers.map((label,i)=>tableRow([label,before[i],after[i],change(before[i],after[i])])));
  const total=values=>values.reduce((sum,n)=>sum+n,0);
  $('trendTotal').replaceChildren(tableRow(['합계',total(before),total(after),change(total(before),total(after))]));
}
function showTrend({before,after,names}){
  const {headers}=after;
  showTotals(headers,before.totals,after.totals);
  $('trendTrack').replaceChildren(...headers.map(label=>new Option(label,label)));
  $('trendQuery').value='';
  function filter(){
    const col=headers.indexOf($('trendTrack').value)+1,matchesName=departmentMatcher($('trendQuery').value);
    const rows=[];
    for(const [name,pair] of names){
      const a=pair.before?.[col],b=pair.after?.[col];
      const unit=admissionLabels.describe('가천대',name,pair.after?2027:2026,headers[col-1]);
      const suffix=pair.oldName?' (2026 '+pair.oldName+')':'';
      if(!matchesName([unit.name+suffix,...unit.tags].join(' '))||(a==null&&b==null))continue;
      const tr=tableRow([name,seatText(pair,'before',col),seatText(pair,'after',col),pair.reorganized?'조직 개편':change(a,b)]);
      showUnit(tr.firstChild,unit,suffix);
      rows.push(tr);
    }
    if(!rows.length){
      const empty=tableRow(['해당하는 모집단위가 없습니다.']);
      empty.firstChild.colSpan=4;rows.push(empty);
    }
    $('unitTrend').replaceChildren(...rows);
    $('unitTrend').closest('.trendScroll').scrollTop=0;
  }
  $('trendTrack').onchange=$('trendQuery').oninput=filter;
  filter();$('trendPanel').hidden=false;
}
function noGuide(school,failed){
  $('feedback').textContent=failed?'등록 자료를 조회할 수 없습니다.':'이 학교의 2027학년도 모집표가 아직 등록되지 않았습니다.';
  if(school===swu){
    const a=document.createElement('a');a.href=swuSource;a.textContent='서울여대 입학처 모집요강 ↗';
    a.target='_blank';a.rel='noopener noreferrer';$('feedback').append(' ',a);
  }
}
async function lookup(raw){
  const id=++lookupId;
  clearPublic();
  $('schedule').hidden=true;
  let school;
  try{school=schoolValue(raw);}catch(e){$('feedback').textContent=e.message;return;}
  $('query').value=school;
  $('school-list').open=false;
  filterSchools('',school);
  const url=new URL(location.href);url.searchParams.set('school',school);history.replaceState(null,'',url);
  if(Object.hasOwn(schedules,school)){
    const {source,rows}=schedules[school];
    showSchedule(school,source,rows);
  }
  $('feedback').textContent='모집표 조회 중…';
  try{
    const builtIn=Object.hasOwn(verified,school)?verified[school]:null;
    if(builtIn)await showVerified(id,school,builtIn);
    if(id!==lookupId)return;
    const guide=await quotaGuide(school);
    if(id!==lookupId)return;
    if(!guide){if(!builtIn)noGuide(school,false);return;}
    if(builtIn&&guide.sourceHash===builtIn.hash&&guide.pages.join(',')===(builtIn.pages??[builtIn.page]).join(','))return;
    const pdf=await quotaExcerpt(school,guide);
    if(await hash(await pdf.arrayBuffer())!==guide.excerptHash)throw Error('모집표 파일을 대조하지 못했습니다.');
    if(id!==lookupId)return;
    clearPublic();
    showSource(school,guide.pages,guide.source);
    publicUrl=URL.createObjectURL(pdf);$('publishedPdf').src=publicUrl+'#view=FitH';
    $('excerptLink').href=publicUrl;$('publishedPdf').hidden=$('excerptLink').hidden=false;
  }catch{
    if(id===lookupId && $('result').hidden)noGuide(school,true);
  }
}
$('availableSchools').replaceChildren(...[...new Set([...Object.keys(verified),...Object.keys(schedules)])]
  .sort((a,b)=>a.localeCompare(b,'ko')).map(name=>new Option(name,name)));
for(const option of $('availableSchools').options){
  const button=document.createElement('button');
  button.textContent=option.value;
  button.onclick=()=>{lookup(option.value);$('query').focus({preventScroll:true});window.scrollTo(0,0);};
  $('school-options').append(button);
}
function filterSchools(text,selected){
  const normalize=s=>s.normalize('NFKC').replace(/\s+/g,'').replaceAll('대학교','대').replaceAll('여자대','여대');
  const q=normalize(text);
  let count=0;
  for(const button of $('school-options').children){
    const name=button.textContent;
    button.hidden=!normalize(name).includes(q)&&name!==schoolName(q);
    if(!button.hidden)count++;
    if(name===selected)button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  }
  $('matching-schools').textContent=count?count+'개 대학·캠퍼스':'목록에 일치하는 대학이 없습니다.';
}
filterSchools('');
$('query').oninput=()=>{
  $('school-list').open=true;
  filterSchools($('query').value);
};
$('query').onfocus=()=>$('query').select();
$('lookup').onsubmit=e=>{e.preventDefault();lookup($('query').value);};
const initial=new URLSearchParams(location.search).get('school');
if(initial)lookup(initial);

function invalidate(){
  ++editId;draft=null;$('approved').checked=false;$('publish').disabled=true;$('review').hidden=true;
  $('reviewPdf').removeAttribute('src');if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl='';
}
function pageNumbers(text,count){
  const pages=new Set();
  for(const token of text.split(',')){
    const match=token.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    const from=Number(match?.[1]),to=Number(match?.[2]??from);
    if(!match||from<1||to<from||to>count)throw Error('원본의 1~'+count+'쪽 안에서 쪽 번호를 입력해 주세요.');
    for(let n=from;n<=to;n++)pages.add(n);
  }
  return [...pages].sort((a,b)=>a-b);
}
function adminError(e){
  if(e.code==='permission-denied')return '관리자 등록과 모집표 게시 규칙을 확인해 주세요.';
  if(e.code==='auth/popup-closed-by-user')return '계정 선택을 취소했습니다.';
  return e.message||'처리하지 못했습니다. 다시 시도해 주세요.';
}
let connected=false,sessionCheck;
async function showAccount(user){
  invalidate();$('editor').hidden=true;
  connected=!!user;$('adminLogin').textContent=user?'계정 연결 해제':'관리자 계정 연결';
  if(!user){$('adminState').textContent='';return;}
  const admin=await quotaAdmin(user);
  $('editor').hidden=!admin;$('adminState').textContent=admin?'모집표를 게시할 수 있습니다.':'모집표 게시 권한이 없는 계정입니다.';
}
$('management').ontoggle=()=>{
  if($('management').open && !sessionCheck)sessionCheck=account().then(showAccount).catch(e=>$('adminState').textContent=adminError(e));
};
$('adminLogin').onclick=async()=>{
  $('adminLogin').disabled=true;
  try{await sessionCheck;if(connected){await logout();await showAccount(null);}else await showAccount(await login());}
  catch(e){$('adminState').textContent=adminError(e);}
  finally{$('adminLogin').disabled=false;}
};
$('editor').oninput=()=>{invalidate();$('adminState').textContent='';};
$('file').onchange=async()=>{
  invalidate();const file=$('file').files[0];
  if(fileUrl)URL.revokeObjectURL(fileUrl);
  fileUrl=file?URL.createObjectURL(file):'';$('fileLink').href=fileUrl;$('fileLink').hidden=!file;
  $('fileInfo').textContent='';
  if(!file)return;
  const id=editId;
  const digest=await hash(await file.arrayBuffer());
  const known=Object.entries(verified).find(([,g])=>g.hash===digest);
  if(known&&id===editId){
    const [school,g]=known;
    $('college').value=school;$('source').value=g.source;$('pages').value=g.page;
    $('fileInfo').textContent='입학처에서 확인한 '+school+' 원본과 일치합니다.';
  }
};
$('editor').onsubmit=async e=>{
  e.preventDefault();invalidate();const id=editId;
  try{
    const school=schoolValue($('college').value),source=officialUrl($('source').value);
    const raw=$('pages').value, bytes=await $('file').files[0].arrayBuffer();
    await import('./pdf-lib.min.js');
    const {PDFDocument}=globalThis.PDFLib;
    let original;
    try{original=await PDFDocument.load(bytes);}catch{throw Error('PDF를 읽을 수 없습니다. 암호가 걸려 있다면 입학처 원본을 확인해 주세요.');}
    const pages=pageNumbers(raw,original.getPageCount());
    const out=await PDFDocument.create();
    for(const page of await out.copyPages(original,pages.map(n=>n-1)))out.addPage(page);
    const pdf=await out.save();
    const [sourceHash,excerptHash,current]=await Promise.all([hash(bytes),hash(pdf),quotaGuide(school)]);
    if(id!==editId)return;
    const known=Object.entries(verified).find(([,g])=>g.hash===sourceHash);
    if(known && known[0]!==school)throw Error('이 PDF는 '+known[0]+' 모집요강입니다. 대학 이름을 확인해 주세요.');
    draft={guide:{school,source,sourceHash,excerptHash,pages},pdf,expected:current?.version||null};
    previewUrl=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));
    $('reviewPdf').src=previewUrl;$('reviewLink').href=previewUrl;
    $('reviewTitle').textContent=school+' · 원본 '+pages.join(', ')+'쪽';
    $('review').hidden=false;$('adminState').textContent='';
  }catch(e){if(id===editId)$('adminState').textContent=adminError(e);}
};
$('approved').onchange=()=>{$('publish').disabled=!draft||!$('approved').checked;};
$('publish').onclick=async()=>{
  if(!draft||!$('approved').checked)return;
  const {guide,pdf,expected}=draft;
  const controls=[...$('editor').elements,$('approved'),$('publish'),$('adminLogin')];
  controls.forEach(node=>node.disabled=true);
  try{
    await publishQuota(guide,pdf,expected);
    invalidate();$('adminState').textContent=guide.school+' 모집표를 게시했습니다.';
    await lookup(guide.school);
  }catch(e){invalidate();$('adminState').textContent=adminError(e);}
  finally{controls.forEach(node=>node.disabled=false);$('publish').disabled=true;}
};
