<template>
  <div class="container">
    <div class="banner">
      <a-row>
        <a-col :span="4"></a-col>
        <a-col :span="12">
          <div class="bgImg">
            <div class="banner_title">“藻井彩韵，敦煌绮梦”——砂子塘小学儿童艺术展作品展览<span class="banner_search"><img
                  src="/icons/search.svg" />查看原文</span>
            </div>
            <div class="banner_tips">2024/08/20</div>
          </div>
        </a-col>
      </a-row>
    </div>
    <div class="article">
      
      <div class="text">
        <p>
          在这个被数字光影轻轻拥抱的时代，我们是否还能听见千年前的风，穿越时光长廊，低语着古老的故事？砂子塘小学的孩子们用他们的童心与妙手证明了这一点。在“艺梦同绘·缤纷的种子”儿童艺术展上，他们的每幅作品，都是与古人跨越时空的对话，是对中华传统文化的深情致敬。
        </p>

      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024083/1.png" />
        <!-- <div class="img-tip">活动合影</div> -->
      </div>

      <div class="text">
        <p>
          “艺梦同绘·缤纷的种子”儿童主题艺术展由湖南美术馆、湖南省美术家协会主办，湖南省美术家协会美术教育委员会、湖南省美术家协会策展委员会、湖南省美术家协会少儿美术、连环画、插图装帧艺术委员会，中国流行色协会色彩科普基地、蒲公英行动美术教育专项课题组协办。</p><p>
色彩研究团队协助湖南省美术馆进行展览选题，推动省内小学深度合作作品基地展览，借助展览的凝聚力，架起美术馆与学校的桥梁，拓宽儿童视野，提供交流平台，推动社会教育与学校教育的资源整合。</p><p>
在本次展览中，为了深入表达中国古代建筑中藻井和彩画的艺术魅力，孩子们通过小组合作的形式，利用剪贴和添画的技巧，共同制作藻井长卷和彩画长卷。复杂的藻井结构被简化成了孩子们眼中的天马行空，丰富的装饰化作了五彩斑斓的梦境。

        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024083/2.png" />
        <!-- <div class="img-tip">湖南美术馆公共教育与宣传推广部副主任何灿辉主持活动</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024083/3.png" />
        <!-- <div class="img-tip">湖南美术馆副馆长，省美术家协会策展委员会主任孙婵致辞</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024083/4.png" />
        <!-- <div class="img-tip">湖南美术馆副馆长，省美术家协会策展委员会主任孙婵致辞</div> -->
      </div>

      <div class="text">
        <p>
          此外，孩子们也化身为小小探险家，深入研究敦煌莫高窟壁画的奥秘，将那些古老而神秘的纹样，重新诠释在纸板与木板上。他们的笔触虽稚嫩，却充满了对美的追求与对传统文化的热爱。跨越时空的界限，古老的艺术瑰宝在孩子们的手中焕发出新的生命力。
        </p>
      </div>

      <!-- <div class="section">Part 2 其他老师发言分享</div> -->
      <div class="center-block-img">
        <img class="" src="/course/p2024083/5.png" />
        <!-- <div class="img-tip">朱晓琴老师分享《场域、创造、体验、共鸣——儿童视角下的美育探讨》</div> -->
      </div>
      <div class="text">
        <p>
          古老的藻井彩画与现代的童真相遇，敦煌的壁画与孩子们的笔触交织，每一幅作品，都是一颗种子，蕴含着无限的可能与希望。它是孩子们用艺术编织的梦想，是对中国传统文化的拥抱，更是对未来无限可能的勇敢探索。
        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p2024083/6.png" />
        <!-- <div class="img-tip">尹少淳老师分享《儿童美术的那些事》</div> -->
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