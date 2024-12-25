<template>
  <div class="container">
    <div class="banner">
      <a-row>
        <a-col :span="4"></a-col>
        <a-col :span="12">
          <div class="bgImg">
            <div class="banner_title">小学语文与色彩教育跨学科教学设计招募<span class="banner_search"><img
                  src="/icons/search.svg" />查看原文</span>
            </div>
            <div class="banner_tips">2024/03/24</div>
          </div>
        </a-col>
      </a-row>
    </div>
    <div class="article">
      <div class="text">
        <br>亲爱的小学语文老师们：
      </div>
      
      <div class="text">
        <p>为了探索小学语文学习与色彩教育的跨学科合作，我们计划进行一项小学语文与色彩教学的融合实践研究项目，想要邀请对此有浓厚兴趣和研究热情的小学语文老师成为项目伙伴。</p>
        <p>
          本项目旨在通过将色彩元素融入小学语文教学，通过跨学科教学广域课程金字塔模型建构教学（教学设计图例如下），以激发学生的学习兴趣和想象力，培养他们的审美能力和文学鉴赏能力。通过活动设计、课堂实施和评估分析，我们希望深入研究这种教学模式的有效性和实施策略。
        </p>
      </div>
      <div class="center-block-img">
        <img class="" src="/ongoing/ongoing2403.png" />
        <div class="img-tip">▲教学设计图例</div>
      </div>

      <p class="text">
        招募要求如下：
        <span style="display: block;">1.具有小学语文教育相关经验的教师，对小学语文教育研究具有浓厚兴趣，有强烈的成长愿景；</span>
        <span style="display: block;">2.对色彩教育和创意教学有一定了解和实践经验者优先考虑；</span>
        <span style="display: block;">3.积极主动、思维活跃，具有良好的团队合作能力和沟通能力；</span>
        <span style="display: block;">4.承诺在项目期间能够有时间参与项目研究和课堂实践；</span>
        <span style="display: block;">5.如果您对这一项目感兴趣并符合上述要求，请填写申请并附上教学设计，于 4月3日 前通过邮箱（KHColor@126.com）联系我们。</span>
      
      <p class="text">
        申请内容需要中包括以下内容：
        <span style="display: block;">1.姓名、性别、年龄、联系方式等基本信息；</span>
        <span style="display: block;">2.教育背景、工作经历及教学专长简介；</span>
        <span style="display: block;">3.对该项目的期望和贡献的说明（不超过300字）。</span>
        <span style="display: block;">经过评估，我们将在 4月10日 之前通知优秀的您加入我们的研究团队。</span>
      </p>

      <p class="text">感谢大家对教育事业的支持与关注，希望能与优秀的教育同仁共同开创这一具创新性的学科融合教育研究项目，为小学语文教育探索新的教育途径。</p>

      <p class="text" style="text-align: right; ">儿童色彩教育研究团队</p>
      <p class="text" style="text-align: right; padding-top:0%; margin-top: 0;">2024年03月24日</p>

    </div>
  </div>
</template>

<script>
  export default {
    name: 't-202301',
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