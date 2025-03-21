<template>
  <div class="container">
    <div class="banner">
      <a-row>
        <a-col :span="4"></a-col>
        <a-col :span="12">
          <div class="bgImg">
            <div class="banner_title">以美育人 以彩润心：砂子塘学校探索新时代美育实践新路径<span class="banner_search"><img src="/icons/search.svg" /><a
                  href="https://mp.weixin.qq.com/s/z9vpcNlMgWB-fZG58iCgsw"></a>查看原文</span>
            </div>
            <div class="banner_tips">2025/03/21</div>
          </div>
        </a-col>
      </a-row>
    </div>
    <div class="article">

      <div class="section">国际色彩日：让科学之美点亮成长之路</div>

      <div class="text">
        <p>
          2013年，国际色彩协会（AIC）以"国际光年"为契机，向联合国教科文组织发起倡议，将每年3月21日确立为"国际色彩日"。这一全球性节日以传播色彩科学知识为核心，倡导公众探索色彩现象背后的科学原理，推动色彩科学在人文艺术与科技创新中的深度应用。XX学校积极响应这一倡议，将色彩教育作为美育改革的突破口，构建起独具特色的"沉浸式美育场域"。
        </p>
      </div>

      <div class="section">传承创新：打造儿童色彩素养培育新范式</div>

      <div class="text">
        <p>
          针对6-12岁儿童认知特点，学校自主研发"儿童色彩素养计划"，将中国传统色彩文化精髓融入现代美育体系。通过"理论认知+实践创造"双轨教学模式，开发出古建筑彩绘、敦煌壁画配色解析等特色课程，让学生在感知传统五色体系的同时，建立起跨学科的色彩审美能力。
        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p202503215/1.jpg" />
        <!-- <div class="img-tip">▲11月29日Doi Tong会场时间表</div> -->
      </div>
      <div class="center-block-img">
        <img class="" src="/course/p202503215/2.jpg" />
        <!-- <div class="img-tip">▲11月29日Doi Tong会场时间表</div> -->
      </div>

      <div class="section">浸润成长：构建区域美育协同发展新生态</div>

      <div class="text">
        <p>
          2024年，学校美育实践结出丰硕成果：在湖南美术馆"艺梦同绘·缤纷的种子"主题展中，200余幅学生色彩创意作品惊艳亮相，作品《藻井长卷》、《旋转藻井系列一》、《旋子彩画长卷》、《敦煌纹样系列》获得举办方一致好评，我校在“艺梦同绘·缤纷的种子”儿童主题艺术展工作中组织有力，成绩优异，荣获优秀组织单位奖；深化与中国流行色协会战略合作，首创"高校智库+基础教育"联动模式，引进湖南大学色彩科普团队研发的《儿童色彩美育》课程体系，其创新成果被业界誉为"雨花样本"；联合编纂的《儿童色彩美育》教材即将由湖南美术出版社出版，标志着校本课程向标准化教学资源的跨越式升级。
        </p>
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p202503215/3.jpg" />
        <!-- <div class="img-tip">▲11月29日Doi Tong会场时间表</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p202503215/4.jpg" />
        <!-- <div class="img-tip">▲11月29日Doi Tong会场时间表</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p202503215/5.jpg" />
        <!-- <div class="img-tip">▲11月29日Doi Tong会场时间表</div> -->
      </div>

      <div class="center-block-img">
        <img class="" src="/course/p202503215/6.jpg" />
        <!-- <div class="img-tip">▲11月29日Doi Tong会场时间表</div> -->
      </div>

      <div class="text">
        <p>
        目前，学校正依探索AI色彩分析、VR虚拟写生等前沿技术在教育场景中的应用。未来将持续深化"色彩+"教育模式，通过色彩与文学、历史、环保等领域的有机融合，培育具有民族文化底蕴与创新思维的新时代美育人才。
        </p>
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