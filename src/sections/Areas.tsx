import { useRef } from 'react';
import { useAccordion } from '../hooks/useAccordion';
import { useRevealContent } from '../hooks/useRevealContent';

export function Areas() {
  const section = useRef<HTMLElement>(null);
  useAccordion(section);
  useRevealContent(section, 'reveals');

  return (
    <section className="areas section" id="areas" ref={section} aria-labelledby="areas-title" tabIndex={-1}>
      <div className="areas__corner" aria-hidden="true" data-parallax="-8">
        {/* ORN:canto */}
        <svg className="orn orn--canto" viewBox="0 0 340 340" aria-hidden="true" focusable="false">
          <path className="orn-stem" d="M-4 330C3.3 321.7 27.7 300 40 280C52.3 260 56.7 231.7 70 210C83.3 188.3 98.3 166.7 120 150C141.7 133.3 176.7 125 200 110C223.3 95 250 68.3 260 60" pathLength="1" />
          <path className="orn-stem orn-twig" d="M44.3 272.1L60.8 263.6" pathLength="1" />
          <path className="orn-leaf" d="M60.8 263.6Q74.1 243.6 84.2 221.9M84.2 221.9C98.5 222.1 120.1 193.7 121.2 167.4C97.2 178.2 78.8 208.7 84.2 221.9M86.1 219.2Q103.4 195.1 117.5 172.9M84.2 221.9C92.4 211.1 82.2 183.6 62 172.5C56.9 195 70.7 220.9 84.2 221.9M83.1 219.5Q73.8 196.9 64.2 177.5M84.2 221.9C92.6 232.8 123.8 230.9 141.6 214.7C120.3 203.4 89.6 209.3 84.2 221.9M87.1 221.6Q113 219.1 135.8 215.4" pathLength="1" />
          <path className="orn-leaf" d="M60.8 263.6Q84.1 265.2 107.3 268.2M107.3 268.2C113.9 279.4 146.3 283 167.4 271.4C147.6 257.7 115.1 257.7 107.3 268.2M110.3 268.4Q137.3 270.5 161.4 271.1M107.3 268.2C119.7 269.6 138.3 247.9 138.9 226C118 232.7 102.4 256.6 107.3 268.2M108.8 266.1Q123.7 247.5 135.7 230.2M107.3 268.2C100.2 278.6 110.8 304.9 130 315.6C133.7 294 119.8 269.2 107.3 268.2M108.4 270.6Q118 292.2 127.7 310.8" pathLength="1" />
          <path className="orn-stem orn-twig" d="M87.9 183.3L89.1 171.2" pathLength="1" />
          <path className="orn-leaf" d="M89.1 171.2Q74.3 149.4 72.9 123.1M72.9 123.1C80.4 112.2 69.9 80.9 50.3 66.3C46.1 90.3 60 120.4 72.9 123.1M71.8 120.3Q62.3 94.4 52.6 72M72.9 123.1C69.3 111.2 43.5 104 24.5 113.3C38.4 129.2 64.9 132.7 72.9 123.1M70.5 122.6Q48.8 117.5 29.3 114.3M72.9 123.1C85.5 125.5 106.1 104.8 108.6 82.5C86.8 87.8 68.9 111 72.9 123.1M74.7 121.1Q91.3 103.3 105.1 86.5" pathLength="1" />
          <path className="orn-leaf" d="M89.1 171.2Q103.2 140.1 124.8 113.6M124.8 113.6C138.3 114.2 159.7 88.2 161.6 63.3C138.5 72.7 120.1 101 124.8 113.6M126.6 111.1Q143.8 88.9 157.9 68.3M124.8 113.6C133.3 103.8 125.6 75.4 107.2 62.2C100.8 83.9 112.1 111.1 124.8 113.6M123.9 111.1Q116.7 87.7 109 67.3M124.8 113.6C132.9 123.9 162.7 121.8 179.7 106.3C159.3 95.8 129.9 101.6 124.8 113.6M127.5 113.3Q152.3 110.7 174.2 107" pathLength="1" />
          <path className="orn-fruit" d="M89.1 171.2L78 190.4M83.9 198.5L83.8 199.8L83.2 201.1L82.4 202.2L81.5 203.2L80.4 203.9L79.4 204.5L78.4 205L77.4 205.5L76.5 206.1L75.6 206.7L74.5 207.3L73.4 207.8L72.1 208.2L70.7 208.3L69.4 208.2L68.1 207.6L67 206.8L66.2 205.7L65.6 204.5L65.3 203.2L65.2 201.9L65.2 200.7L65.2 199.6L65.2 198.5L65.2 197.4L65.2 196.3L65.2 195.1L65.3 193.8L65.6 192.5L66.2 191.3L67 190.2L68.1 189.3L69.4 188.8L70.7 188.6L72.1 188.7L73.4 189.1L74.5 189.7L75.6 190.3L76.5 190.9L77.4 191.4L78.4 192L79.4 192.5L80.4 193.1L81.5 193.8L82.4 194.7L83.2 195.8L83.8 197.1L83.9 198.5M73.4 198.5L65.3 198.5M73.4 198.5L77.4 191.5M73.4 198.5L77.4 205.4" pathLength="1" />
          <path className="orn-stem orn-twig" d="M163 127.9L180.3 131.7" pathLength="1" />
          <path className="orn-leaf" d="M180.3 131.7Q205.1 126.7 229.4 119.3M229.4 119.3C237.4 126.9 264.8 122.3 279.4 107.9C260 101.2 233.3 108.9 229.4 119.3M231.9 118.7Q254.5 114.2 274.4 109M229.4 119.3C239.7 117.6 248.2 97 242.4 80.3C227.7 90.1 222.2 111.7 229.4 119.3M230 117.4Q236.5 100 241.1 84.2M229.4 119.3C227 129.8 244.1 147.9 262.8 150.7C258.8 132.2 239.7 116.3 229.4 119.3M231 120.9Q245.7 135.4 259.5 147.6" pathLength="1" />
          <path className="orn-leaf" d="M180.3 131.7Q205.2 146.3 224.7 167.6M224.7 167.6C224.2 178.7 245.9 196.5 266.5 198.1C258.7 179 235.3 163.7 224.7 167.6M226.8 169.1Q245.2 183.4 262.3 195.1M224.7 167.6C233.1 174.5 257.3 167.8 268.7 152.3C250.2 147.2 227 156.9 224.7 167.6M226.9 166.8Q246.9 160.5 264.3 153.8M224.7 167.6C214.9 171.4 210.7 193.4 219.8 208.7C232.2 196 233.4 173.6 224.7 167.6M224.5 169.6Q221.6 188.1 220.2 204.6" pathLength="1" />
          <path className="orn-leaf" d="M258.7 61.1Q257.5 35.7 262.1 10.7M262.1 10.7C271.5 4.1 272.5 -24.6 261 -42.5C250.2 -24.2 252.3 4.5 262.1 10.7M262 8.1Q262.1 -15.9 261.1 -37.2M262.1 10.7C264.9 0 248.2 -18.9 229.1 -22.1C232.4 -3 251.3 13.6 262.1 10.7M260.4 9.1Q246 -6.1 232.4 -18.8M262.1 10.7C272.2 15.1 292.7 1.5 298.2 -16.7C279.1 -16.3 260.6 -0.2 262.1 10.7M263.9 9.4Q280.5 -2.5 294.6 -14" pathLength="1" />
          <path className="orn-leaf" d="M258.7 61.1Q273.3 37.7 297.5 24.5M297.5 24.5C309 26.6 330.5 6.8 335.2 -14.4C314.2 -9.1 295.1 13 297.5 24.5M299.4 22.5Q316.8 5.5 331.4 -10.5M297.5 24.5C305.8 16.9 301.9 -7.7 287.3 -20.5C279.7 -2.7 286.8 21.2 297.5 24.5M297 22.2Q293.1 1.8 288.3 -16M297.5 24.5C300.3 35.4 324.7 44.2 343.6 37.8C331.1 22.4 305.8 16.7 297.5 24.5M299.8 25.2Q320.4 31.8 338.9 36.5" pathLength="1" />
          <path className="orn-leaf" d="M258.7 61.1Q281.2 71.4 305.7 67.6M305.7 67.6C311.6 77.6 340.5 80.8 359.3 70.5C341.7 58.2 312.7 58.3 305.7 67.6M308.4 67.7Q332.5 69.7 354 70.2M305.7 67.6C316.4 70.3 334.1 53.9 336.3 35.2C317.7 38.4 302.3 57.1 305.7 67.6M307.2 66Q321.5 51.8 333.2 38.4M305.7 67.6C299.7 76.9 309.8 99.6 327 108.1C329.8 89.1 316.8 67.9 305.7 67.6M306.8 69.6Q315.8 88.2 324.9 104.1" pathLength="1" />
        </svg>
        {/* /ORN */}
      </div>
      <div className="wrap areas__layout">
        <header className="areas__head">
          <h2 className="h2" id="areas-title" data-split="">Áreas de <em>atuação</em></h2>
          <p className="section-head__lead" data-reveal="">Orientação jurídica e acompanhamento de processos, na via judicial e extrajudicial.</p>
        </header>

        <div className="areas__grid">
          <figure className="areas__figure">
            <div className="plate">
              <img data-parallax="4" src="/img/gravura-retrato-refinada.webp" width="1000" height="1500" loading="lazy" decoding="async"
                   alt="Retrato em gravura de linhas de Raimundo Evilásio Lima dos Santos, de terno e gravata." />
            </div>
            {/* ORN:retrato */}
            <svg className="orn orn--retrato" viewBox="0 0 600 820" aria-hidden="true" focusable="false">
              <path className="orn-stem" d="M600 800C590 793.3 553.3 770 540 760C526.7 750 518 760 520 740C522 720 546 676.7 552 640C558 603.3 556.7 556.7 556 520C555.3 483.3 549.3 436.7 548 420" pathLength="1" />
              <path className="orn-stem orn-twig" d="M529.4 709.2L540.3 700.3" pathLength="1" />
              <path className="orn-leaf" d="M540.3 700.3Q546.6 670.8 564 646.3M564 646.3C579.1 644.6 598.6 611.9 596.6 583.9C572.4 598.3 556.7 632.9 564 646.3M565.6 643.1Q581 615.5 593.3 590.1M564 646.3C570.3 633.4 554.2 607.4 531.1 600.5C530.3 624.7 549.8 648.2 564 646.3M562.3 644Q548.2 622.9 534.4 605.1M564 646.3C572.8 658 605.9 656.1 624.8 638.9C602.4 626.7 569.8 632.8 564 646.3M567 645.9Q594.5 643.4 618.7 639.7" pathLength="1" />
              <path className="orn-leaf" d="M540.3 700.3Q576.4 697.7 609 681.8M609 681.8C620.7 690.2 655.2 679.5 671.6 658.5C645.4 653.2 612.3 667.7 609 681.8M612.1 680.6Q640.6 670.9 665.3 660.8M609 681.8C622.5 679 633.8 650.7 626.4 628.1C607.2 642 599.6 671.6 609 681.8M609.9 679.1Q618.5 655.2 624.7 633.5M609 681.8C606.1 695.4 628.1 717.7 652.1 720.3C646.8 696.7 622.2 677.4 609 681.8M611.1 683.7Q630 701.6 647.8 716.4" pathLength="1" />
              <path className="orn-stem orn-twig" d="M556.1 595.6L565.8 585.4" pathLength="1" />
              <path className="orn-leaf" d="M565.8 585.4Q579.4 564.2 583 539.2M583 539.2C594.9 536 606.4 507.4 601.3 485.2C583.7 499.7 575.4 529.4 583 539.2M583.9 536.5Q592.8 512.4 599.5 490.6M583 539.2C587.8 528.4 573.7 506.3 554.3 500C554.4 520.4 571.2 540.6 583 539.2M581.5 537.2Q569.2 519.2 557.1 504M583 539.2C591.2 547.8 618.5 543.2 632.7 527.6C613 519.9 586.6 527.8 583 539.2M585.4 538.6Q608 534.1 627.7 528.8" pathLength="1" />
              <path className="orn-leaf" d="M565.8 585.4Q601.8 580.3 636.3 569.2M636.3 569.2C648.7 579.6 688.2 570.4 708.2 548.1C679.3 540.2 641.1 553.7 636.3 569.2M639.9 568.2Q672.5 559.5 701 550.2M636.3 569.2C651.5 566.9 665.4 536.3 658.1 510.9C636 525.2 626.3 557.5 636.3 569.2M637.4 566.3Q648.1 540.4 656 516.8M636.3 569.2C632.6 584.3 656 609.6 682.5 613.1C677.6 586.8 651.1 564.7 636.3 569.2M638.6 571.4Q658.8 591.8 677.9 608.7" pathLength="1" />
              <path className="orn-fruit" d="M565.8 585.4L587.6 589.3M607.2 590.9L607.3 592.3L607 593.6L606.3 594.8L605.4 595.9L604.3 596.7L603.2 597.3L602 597.7L600.9 598.1L599.9 598.4L598.9 598.8L597.9 599.2L596.8 599.6L595.6 600L594.3 600.2L592.9 600.2L591.6 599.9L590.4 599.3L589.3 598.3L588.6 597.2L588.2 595.9L588 594.5L588.1 593.2L588.3 592L588.5 590.9L588.7 589.8L588.9 588.8L589 587.7L589.2 586.5L589.5 585.3L590 584.1L590.6 582.9L591.6 581.9L592.8 581.1L594.1 580.7L595.4 580.7L596.8 580.9L598 581.5L599.1 582.2L600.1 582.9L600.9 583.7L601.7 584.4L602.6 585.1L603.4 585.8L604.4 586.5L605.3 587.4L606.1 588.4L606.8 589.6L607.2 590.9M596.8 590.9L599.5 598.4M596.8 590.9L588.9 589.5M596.8 590.9L602 584.7" pathLength="1" />
              <path className="orn-stem orn-twig" d="M555.3 501L545.6 490.9" pathLength="1" />
              <path className="orn-leaf" d="M545.6 490.9Q538.3 473.5 522.7 462.7M522.7 462.7C525.9 454.6 514.2 436.1 499.4 429.8C500.4 445.9 514 463 522.7 462.7M521.6 461.1Q511.4 446 501.7 433.1M522.7 462.7C518.6 455.6 500.7 454.9 489.8 463.7C501.3 471.8 519 470.1 522.7 462.7M521.1 462.8Q506.3 462.7 493.1 463.6M522.7 462.7C530.8 460.4 536.5 442.3 531.1 428.7C520 438.2 516.7 456.9 522.7 462.7M523.1 461Q527.4 445.8 530.2 432.1" pathLength="1" />
              <path className="orn-leaf" d="M548.2 422.2Q523.2 408.4 510.1 382.9M510.1 382.9C513.3 371.2 494.6 347.2 473.1 340.5C476.8 362.7 498 384.5 510.1 382.9M508.3 380.8Q492.1 361.3 476.8 344.7M510.1 382.9C503 373.8 477.6 375.8 463.5 389.9C481.1 399.2 506 393.8 510.1 382.9M507.8 383.3Q486.7 385.7 468.2 389.2M510.1 382.9C521.1 379.2 527.2 354.7 518.4 337C504 350.5 501.1 375.6 510.1 382.9M510.5 380.6Q514.9 360.1 517.6 341.6" pathLength="1" />
              <path className="orn-leaf" d="M548.2 422.2Q539.6 403.1 540.9 382.1M540.9 382.1C550 373.6 546.7 342.9 531.7 325.7C523 346.8 529.7 377 540.9 382.1M540.5 379.3Q537 353.8 532.6 331.3M540.9 382.1C540.9 370.1 518.1 354.5 497 356C505.8 375.2 530.4 387.8 540.9 382.1M538.7 380.8Q519.3 368.4 501.4 358.6M540.9 382.1C552.7 383.9 570.9 364 572.1 343.3C552.1 349 536.7 371 540.9 382.1M542.5 380.1Q557 363.1 569 347.2" pathLength="1" />
              <path className="orn-leaf" d="M548.2 422.2Q564 406.6 573.5 386.5M573.5 386.5C585.6 385.8 602.2 360.5 601.6 338.2C581.9 348.7 568.2 375.7 573.5 386.5M574.9 384.1Q588.1 362.7 598.8 343M573.5 386.5C581.5 378 575.6 352 559.6 339.1C553 358.6 562.2 383.7 573.5 386.5M572.8 384.2Q567.2 362.7 561 343.9M573.5 386.5C579.9 396.3 606.3 396.6 622.3 384C605.1 373.1 578.8 376.2 573.5 386.5M575.9 386.4Q597.9 386 617.4 384.3" pathLength="1" />
              <path className="orn-stem" d="M0 690C6.7 691.7 28.3 691.3 40 700C51.7 708.7 53.3 732 70 742C86.7 752 111.7 758.3 140 760C168.3 761.7 223.3 753.3 240 752" pathLength="1" />
              <path className="orn-stem orn-twig" d="M68 740.7L73.2 757.9" pathLength="1" />
              <path className="orn-leaf" d="M73.2 757.9Q93.9 776 117.3 790.4M117.3 790.4C117.4 802 140.8 819.3 162.3 819.9C153.2 800.4 128 785.8 117.3 790.4M119.6 791.9Q139.5 805.7 157.8 817M117.3 790.4C125.2 798.2 148.6 792.9 159.8 777.7C142.1 771.2 119.7 779.6 117.3 790.4M119.4 789.8Q138.7 784.7 155.6 779M117.3 790.4C107.7 796 106.3 820.9 117.8 836.4C128.9 820.7 127.1 795.8 117.3 790.4M117.3 792.7Q116.9 813.4 117.8 831.8" pathLength="1" />
              <path className="orn-leaf" d="M73.2 757.9Q64.2 783.3 54.8 808.6M54.8 808.6C44.1 811.1 32.8 836.2 36.7 856.2C52.8 843.9 61.2 817.6 54.8 808.6M53.9 811Q45.2 832.2 38.5 851.5M54.8 808.6C51.1 818.6 65.2 837.9 83 842.7C81.7 824.3 65.3 806.9 54.8 808.6M56.2 810.3Q68.5 826.1 80.2 839.3M54.8 808.6C47.8 800.6 23.2 803.6 9.9 816.9C27.1 824.6 51.1 818.7 54.8 808.6M52.6 809.1Q32.2 812.2 14.4 816.1" pathLength="1" />
              <path className="orn-stem orn-twig" d="M156.1 760.1L169.6 770.2" pathLength="1" />
              <path className="orn-leaf" d="M169.6 770.2Q189.5 784.6 211.2 795.9M211.2 795.9C211.1 806.8 232.7 823.3 252.8 824.2C244.6 805.9 221.3 791.8 211.2 795.9M213.3 797.3Q231.6 810.6 248.6 821.4M211.2 795.9C219.7 802 241.5 793.6 250.5 777.9C232.7 774.4 212.1 785.5 211.2 795.9M213.2 795Q231.1 787.5 246.5 779.7M211.2 795.9C202.3 801.4 201.5 824.8 212.6 839.1C222.6 824.1 220.4 800.8 211.2 795.9M211.3 798.1Q211.3 817.5 212.4 834.8" pathLength="1" />
              <path className="orn-leaf" d="M237.7 752.2Q248.5 731.3 266 715.5M266 715.5C277.4 715.3 294 692.3 294.4 671.3C275.4 680.4 261.5 705.1 266 715.5M267.4 713.3Q280.7 693.7 291.5 675.7M266 715.5C273.3 707.6 267.2 685.2 252.1 675.1C246.4 692.4 255.4 713.7 266 715.5M265.3 713.5Q259.6 695.1 253.5 679.1M266 715.5C270.9 725.3 296 728.8 312.7 719C297.7 706.8 272.3 706.5 266 715.5M268.3 715.7Q289.3 717.9 308.1 718.6" pathLength="1" />
              <path className="orn-leaf" d="M237.7 752.2Q257.3 742.7 278.9 745.6M278.9 745.6C285 753.1 309.2 752.3 323.6 741.5C307.5 733.5 283.5 737 278.9 745.6M281.1 745.4Q301.3 744.1 319.1 741.9M278.9 745.6C288.2 746 300.5 729.3 299.6 713.2C284.6 719.1 274.5 737.3 278.9 745.6M279.9 743.9Q289.7 729.7 297.5 716.5M278.9 745.6C277.2 754.6 292 768.3 307.7 768.9C303.8 753.6 287.4 742.1 278.9 745.6M280.3 746.7Q292.9 757.6 304.8 766.5" pathLength="1" />
              <path className="orn-leaf" d="M237.7 752.2Q259.8 764 275.3 783.7M275.3 783.7C275.1 793.3 294 808.2 311.8 809.2C304.8 792.9 284.3 780.2 275.3 783.7M277.1 785Q293.3 796.9 308.2 806.7M275.3 783.7C281.7 790.3 301.8 786.5 311.9 774.2C297.2 768.4 277.7 774.8 275.3 783.7M277.1 783.2Q293.8 779.5 308.3 775.2M275.3 783.7C267 787.6 264.1 807.9 272.4 821.4C282.7 809.3 283 788.8 275.3 783.7M275.2 785.6Q273.3 802.5 272.7 817.7" pathLength="1" />
            </svg>
            {/* /ORN */}
          </figure>

          <ul className="areas__list">
            <li className="area">
              <span className="area__rule" aria-hidden="true"></span>
              <h3 className="area__head">
                <button className="area__btn" type="button" aria-expanded="true" aria-controls="area-1" id="area-1-btn" data-accordion="">
                  <span className="area__num" aria-hidden="true">01</span>
                  <span className="area__title">Direito de Família e Sucessões</span>
                  <span className="area__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
                </button>
              </h3>
              <p className="area__desc">Questões da família, do fim de uma relação e da divisão de bens após um falecimento.</p>
              <div className="area__panel" id="area-1" role="region" aria-labelledby="area-1-btn">
                <ul className="area__topics">
                  <li>Divórcio e dissolução de união estável</li>
                  <li>Pensão alimentícia, guarda e convivência</li>
                  <li>Inventário e partilha de bens</li>
                  <li>Testamento e planejamento sucessório</li>
                </ul>
              </div>
            </li>
            <li className="area">
              <span className="area__rule" aria-hidden="true"></span>
              <h3 className="area__head">
                <button className="area__btn" type="button" aria-expanded="true" aria-controls="area-2" id="area-2-btn" data-accordion="">
                  <span className="area__num" aria-hidden="true">02</span>
                  <span className="area__title">Direito Previdenciário</span>
                  <span className="area__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
                </button>
              </h3>
              <p className="area__desc">Pedidos e revisões de benefícios junto ao INSS, na via administrativa ou judicial.</p>
              <div className="area__panel" id="area-2" role="region" aria-labelledby="area-2-btn">
                <ul className="area__topics">
                  <li>Aposentadorias, inclusive rural</li>
                  <li>Auxílio por incapacidade e BPC/LOAS</li>
                  <li>Pensão por morte</li>
                  <li>Revisão e recurso de benefício negado</li>
                </ul>
              </div>
            </li>
            <li className="area">
              <span className="area__rule" aria-hidden="true"></span>
              <h3 className="area__head">
                <button className="area__btn" type="button" aria-expanded="true" aria-controls="area-3" id="area-3-btn" data-accordion="">
                  <span className="area__num" aria-hidden="true">03</span>
                  <span className="area__title">Direito do Consumidor</span>
                  <span className="area__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
                </button>
              </h3>
              <p className="area__desc">Problemas na relação com empresas, bancos e prestadores de serviço.</p>
              <div className="area__panel" id="area-3" role="region" aria-labelledby="area-3-btn">
                <ul className="area__topics">
                  <li>Cobranças e descontos indevidos</li>
                  <li>Negativação indevida do nome</li>
                  <li>Produtos com defeito e serviços não prestados</li>
                  <li>Contratos bancários e empréstimos</li>
                </ul>
              </div>
              <span className="area__rule area__rule--end" aria-hidden="true"></span>
            </li>
          </ul>
        </div>
        <img
          className="areas__gravura"
          src="/img/gravura-balanca-justica.webp"
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          alt=""
        />
      </div>
    </section>
  );
}
