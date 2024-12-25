<template>
  <div class="container">
    <div class="banner">
      <a-row>
        <a-col :span="4"></a-col>
        <a-col :span="12">
          <div class="bgImg">
            <div class="banner_title">“走，去逛博物馆”——枫树山悦东方小学儿童艺术展作品展览<span class="banner_search"><img
                  src="/icons/search.svg" />查看原文</span>
            </div>
            <div class="banner_tips">2024/08/09</div>
          </div>
        </a-col>
      </a-row>
    </div>
    <div class="article">

      <div class="text">
        <p>
          在这个快节奏的时代，你是否曾好奇，以前的孩子们玩的是什么玩具？他们住在什么样的房子里？他们生活中有哪些特别的物品？在湖南美术馆的“艺梦同绘·缤纷的种子”儿童主题艺术展中，枫树山悦东方小学的小艺术家们，用一双双稚嫩的手，将那些流淌在历史长河中的童年记忆珍藏并传承。
        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/1.png" />
        <!-- <div class="img-tip">讲座介绍</div> -->
      </div>

      <div class="text">
        <p>
          “艺梦同绘·缤纷的种子”儿童主题艺术展由湖南美术馆、湖南省美术家协会主办，湖南省美术家协会美术教育委员会、湖南省美术家协会策展委员会、湖南省美术家协会少儿美术、连环画、插图装帧艺术委员会，中国流行色协会色彩科普基地、蒲公英行动美术教育专项课题组协办。
        </p>
        <p>色彩研究团队协助湖南省美术馆进行展览选题，推动省内小学深度合作作品基地展览，借助展览的凝聚力，架起美术馆与学校的桥梁，拓宽儿童视野，提供交流平台，推动社会教育与学校教育的资源整合。</p>
        <p>
          本次展览中，枫树山悦东方小学的作品以中国传统文化为主线，孩子们用“剪纸＋长卷”的形式，表达着对传统艺术和文化的关注和思考。他们用剪刻纸的传统方式塑造了稚拙的剪纸人物、精巧的传统建筑和物件。以模拟博物馆的方式，让孩子们穿行于传统玩具、传统建筑、传统物件之中。
        </p>
        <p>画卷中，小小的孩子们与大大的传统物件在体积和色彩上都形成了鲜明对比，孩子们的“小”凸显了传统文化的“博大精深”。从剪纸人物的动作、表情中，我们仿佛能看到孩子们与传统文化之间无声而又热烈的对话。
        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/2.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/3.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/4.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/5.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/6.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/7.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>


      <div class="text">
        <p>
          传统文化遇上童心，碰撞出绚烂的火花。枫树山悦东方小学的孩子们用自己的方式，讲述着对传统文化的理解与热爱，让古老的艺术在新时代焕发出勃勃生机。快来一起聆听童心与古韵的回响，感受那份来自心底的温暖与感动吧！
        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/8.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024081/9.png" />
        <!-- <div class="img-tip">讲座海报</div> -->
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: 'p-202302',
}
</script>

<style lang="less" scoped>
.banner {
  width: 100%;
  height: 20rem;
  background: url('../../../public/bgImg/artical_banner.webp') white top / cover no-repeat;
  display: flex;
  align-items: center;

  .bgImg {
    width: 50vw;

    .banner_title {
      position: relative;
      color: var(--grey-600, #2C2B2B);
      font-family: "Alibaba PuHuiTi 2.0";
      font-size: 3rem;
      font-style: normal;
      font-weight: 700;
      line-height: 3rem;

      /* 100% */
      .banner_search {
        position: absolute;
        color: var(--grey-600, #2C2B2B);
        font-family: Inter;
        font-size: 0.75rem;
        font-style: normal;
        font-weight: 400;
        line-height: normal;

        img {
          width: 1.5rem;
          height: 1.5rem;
          margin: 0 0.3rem 0 0.5rem;
        }
      }
    }

    .banner_tips {
      color: var(--grey-600, #2C2B2B);
      font-family: "Alibaba PuHuiTi 2.0";
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      margin-top: 1.8rem;
    }
  }
}

.col2-2 {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;

  img {
    flex: 1 0 20%;
    width: 40%;
  }
}

.col2-1 {
  display: flex;
  gap: 1rem;
  justify-content: center;

  .col2-1-1 {
    flex: 3;
  }

  .col2-1-2 {
    flex: 1.38;
  }
}
</style>