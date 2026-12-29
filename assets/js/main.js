/* ============================================================
   HONDVO main（P1 拆分）— 导航 / 滚动 / 表单 / 语言切换 UI / 弹窗 / 埋点 / reveal
   来源 index.html: script_head_stats / form_interact / navscroll / giant_interact / tracker / dsv2_reveal / hnav
   ============================================================ */

    (function(){

      var c = window.HONDVO_CFG || {};

      if (c.ga4) {

        var s = document.createElement('script');

        s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(c.ga4);

        document.head.appendChild(s);

        window.dataLayer = window.dataLayer || [];

        function gtag(){dataLayer.push(arguments);}

        gtag('js', new Date());

        gtag('config', c.ga4);

      }

      if (c.baidu) {

        var hm = document.createElement('script');

        hm.src = 'https://hm.baidu.com/hm.js?' + encodeURIComponent(c.baidu);

        document.head.appendChild(hm);

      }

      /* Microsoft Clarity（2026-10-06 接入；2026-11-05 改为「同意后加载」）
         免费无限量的行为分析，提供热图与会话录屏，用于观察客户真实操作路径。
         采用它而非 GA4 的原因：GA4 需 Google 账号，本环境无法注册。

         ⚠️ 合规约束：只有用户在 Cookie 横幅点「接受并继续」后才允许注入。
         选「仅必要」（rejected）则永不加载，全程不产生任何 clarity.ms 请求。
         调用入口：① 本文件末尾同意层的 accept 回调；② 下方「已同意回访者」判断。 */
      var clarityLoaded = false;

      window.HONDVO_loadClarity = function () {

        if (clarityLoaded || !c.clarity) return;

        clarityLoaded = true;

        (function (w, d, id) {

          w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); };

          var t = d.createElement('script');

          t.async = 1; t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(id);

          var y = d.getElementsByTagName('script')[0];

          y.parentNode.insertBefore(t, y);

        })(window, document, c.clarity);

      };

      // 回访者：上次已点「接受」→ 直接加载，不必再等横幅
      try {

        if (localStorage.getItem('hondvo_cookie_consent') === 'accepted') window.HONDVO_loadClarity();

      } catch (e) {}

    })();

(function(){
  'use strict';
  function esc(s){ return (s==null?'':String(s)).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  var MOLD = {
    caps: [
      {icon:'⊟', key:'ivd', zh:'诊断与 IVD 耗材模具', en:'Diagnostic & IVD Molds',
       desc:'Precision injection molds for IVD in-vitro diagnostic consumables, for rapid-test cassettes, reagent cartridges and microfluidic medical components.',
       tags:['快速检测卡','试剂盒','微流控医疗部件'], photos:['images/ivd_mold_1.webp','images/ivd_mold_2.webp','images/ivd_mold_3.webp','images/ivd_mold_4.webp']},
      {icon:'✚', key:'interv', zh:'介入与植入精密模具', en:'Interventional & Implantable Molds',
       desc:'Ultra-precision injection molds for interventional & implantable medical parts. Micron-level cavity tolerance, compatible with implant-grade PEEK, ISO 13485 compliant for orthopedic implants and micro interventional instrument components.',
       tags:['微米级公差','骨科植入物','微创介入部件'], photos:['images/interv_mold_1.webp','images/interv_mold_2.webp','images/interv_mold_3.webp','images/interv_mold_4.webp','images/interv_mold_5.webp']},
      {icon:'⊞', key:'drug', zh:'给药与药包模具', en:'Drug Delivery & Packaging Molds',
       desc:'Multi-cavity valve-gate hot-runner, low-contamination clean-room design for auto-injector pens, nasal spray and pharmaceutical packaging parts, GMP & ISO 13485 compliant for high-volume production.',
       tags:['多腔热流道','自动注射笔','药品包装部件'], photos:['images/drug_mold_1.webp','images/drug_mold_2.webp','images/drug_mold_3.webp','images/drug_mold_4.webp']},
      {icon:'◑', key:'lsr', zh:'LSR 液态硅胶模具', en:'LSR Liquid Silicone Rubber Molds',
       desc:'Injection molds for medical silicone parts, seals, baby nipples, goggles, electronic keypads and automotive silicone components. Suitable for multi-cavity tooling, cold runner systems and high-precision cavity manufacturing, supporting clean production and medical device compliance.',
       tags:['冷流道多腔','医疗硅胶件','密封件'], photos:['images/lsr_mold_1.webp','images/lsr_mold_2.webp','images/lsr_mold_3.webp','images/lsr_mold_4.webp']}
    ],
    flow: [
      {n:'1', zh:'DFM 分析', en:'DFM Review', desc:'结合医疗法规做可制造性与风险分析，含生物相容材料选型。'},
      {n:'2', zh:'模具设计', en:'Design & Sim', desc:'3D 设计与模流仿真，优化浇口、冷却与洁净排气。'},
      {n:'3', zh:'精密加工', en:'CNC / EDM', desc:'型腔、电极 μm 级加工，洁净车间内成型。'},
      {n:'4', zh:'组装抛光', en:'Assembly & Polish', desc:'电极装配、镜面抛光与间隙调配。'},
      {n:'5', zh:'试模调参', en:'Trial & Tune', desc:'试模打样，优化工艺与外观，留样封样。'},
      {n:'6', zh:'验证量产', en:'IQ/OQ/PQ', desc:'模具安装/运行/性能确认，合规放行量产。'}
    ],
    equip: {
      order:['cnc','edm','wire','grinder','injection','qc'],
      data: {
        cnc:{zh:'CNC 数控加工设备', en:'CNC Machining Centers', items:[
          {n:'Hauser S35',id:'hauser-s35',m:'坐标磨',o:'瑞士',p:'0.001mm',q:1},{n:'Hauser S50L',id:'hauser-s50l',m:'坐标磨',o:'瑞士',p:'0.001mm',q:1},
          {n:'Mazak QTE 200L',id:'mazak-qte-200l',m:'CNC车床',o:'日本',p:'±0.002mm',q:1},{n:'Kellenberger K10',id:'kellenberger-k10',m:'数控磨床',o:'瑞士',p:'±0.0005mm',q:1},
          {n:'MAKINO V90S',id:'makino-v90s',m:'五轴龙门',o:'日本',p:'0.005mm',q:1},{n:'YASDA YMC430',id:'yasda-ymc430',m:'高速CNC',o:'日本',p:'0.001mm',q:2},
          {n:'YASDA YMC650',id:'yasda-ymc650',m:'高速CNC',o:'日本',p:'0.001mm',q:1},{n:'RODERS RXP501',id:'roders-rxp501',m:'CNC',o:'德国',p:'0.002mm',q:1},
          {n:'RODERS RXP601DSH',id:'roders-rxp601dsh',m:'五轴CNC',o:'德国',p:'0.002mm',q:1},{n:'FANUC A-T14iF',id:'fanuc-a-t14if',m:'CNC',o:'日本',p:'0.005mm',q:1},
          {n:'FANUC a-D21MiB',id:'fanuc-a-d21mib',m:'CNC',o:'日本',p:'0.005mm',q:2},{n:'HURCO VMX42HSi',id:'hurco-vmx42hsi',m:'CNC',o:'美国',p:'0.005mm',q:2},
          {n:'AWEA SP-2016',id:'awea-sp-2016',m:'龙门',o:'台湾',p:'0.01mm',q:1},{n:'WELE RB-212',id:'wele-rb-212',m:'龙门',o:'台湾',p:'0.01mm',q:1},
          {n:'YCM NCV-102AM',id:'ycm-ncv-102am',m:'CNC铣',o:'台湾',p:'—',q:2},{n:'YCM NXV-1020AM',id:'ycm-nxv-1020am',m:'CNC铣',o:'台湾',p:'—',q:1},
          {n:'KERUISI K-540A',id:'keruisi-k-540a',m:'CNC',o:'中国',p:'0.005mm',q:2},{n:'KERUISI K540iH',id:'keruisi-k540ih',m:'CNC',o:'中国',p:'0.005mm',q:2}]},
        edm:{zh:'EDM 电火花加工设备', en:'EDM Machines', items:[
          {n:'AgieCharmilles Form P350',id:'agiecharmilles-form-p350',m:'成型机',o:'瑞士',p:'0.002mm',q:3},{n:'Sodick AD32Ls',id:'sodick-ad32ls',m:'成型机',o:'日本',p:'0.005mm',q:2},
          {n:'MAKINO EDGE3i',id:'makino-edge3i',m:'成型机',o:'日本',p:'0.005mm',q:1},{n:'MAKINO EDGE2i',id:'makino-edge2i',m:'成型机',o:'日本',p:'0.003mm',q:1}]},
        wire:{zh:'线切割设备', en:'Wire-Cut EDM', items:[
          {n:'Seibu M50HP',id:'seibu-m50hp',m:'慢走丝',o:'日本',p:'—',q:2},{n:'SODICK AQ550LS',id:'sodick-aq550ls',m:'慢走丝',o:'日本',p:'0.003mm',q:1},
          {n:'SODICK AQ360LS',id:'sodick-aq360ls',m:'慢走丝',o:'日本',p:'0.005mm',q:1},{n:'SANNIU',id:'sanniu',m:'慢走丝',o:'台湾',p:'—',q:3}]},
        grinder:{zh:'精密磨床设备', en:'Precision Grinders', items:[
          {n:'Okamoto 126DX',id:'okamoto-126dx',m:'精密磨床',o:'日本',p:'0.002mm',q:1},{n:'Okamoto 95DX',id:'okamoto-95dx',m:'精密磨床',o:'日本',p:'0.005mm',q:1},
          {n:'Okamoto ACC-450ST',id:'okamoto-acc-450st',m:'精密磨床',o:'日本',p:'0.002mm',q:2},{n:'PERMANET 618S',id:'permanet-618s',m:'精密磨床',o:'台湾',p:'0.005mm',q:1},
          {n:'PERMANET HF618S',id:'permanet-hf618s',m:'精密磨床',o:'台湾',p:'0.01mm',q:1}]},
        injection:{zh:'注塑机', en:'Injection Molding Machines', items:[
          {n:'SUMITOMO SE50EV',id:'sumitomo-se50ev',m:'电动',o:'日本',p:'500KN',q:2},{n:'SUMITOMO SE100EV',id:'sumitomo-se100ev',m:'电动',o:'日本',p:'1000KN',q:4},
          {n:'SUMITOMO SE180EV',id:'sumitomo-se180ev',m:'电动',o:'日本',p:'1800KN',q:4},{n:'TOYO CS-230',id:'toyo-cs-230',m:'电动',o:'日本',p:'2300KN',q:2},
          {n:'TOYO CS-280',id:'toyo-cs-280',m:'电动',o:'日本',p:'2800KN',q:1},{n:'HAITIAN 90~800',id:'haitian-90-800',m:'通用',o:'中国',p:'900~8000KN',q:4},
          {n:'BALZEA V200SD',id:'balzea-v200sd',m:'立式',o:'—',p:'2000KN',q:1},{n:'ZSV160/120-LSR',id:'zsv160-120-lsr',m:'液态硅胶专用',o:'—',p:'—',q:3}]},
        qc:{zh:'品质检测设备', en:'Quality Inspection Equipment', items:[
          {n:'HEXAGON VIEWMAX D4',id:'hexagon-viewmax-d4',m:'CMM+3D扫描',o:'—',p:'0.005mm',q:1},{n:'HEXAGON Global S 5.07.05',id:'hexagon-global-s-5-07-05',m:'CMM',o:'—',p:'0.0012mm',q:1},
          {n:'HEXAGON Classic 686',id:'hexagon-classic-686',m:'CMM',o:'—',p:'0.0017mm',q:1},{n:'NIKON VMA-4540',id:'nikon-vma-4540',m:'2.5D CMM',o:'—',p:'0.0012mm',q:1},
          {n:'HEXAGON RigelScan Ultra',id:'hexagon-rigelscan-ultra',m:'手持3D扫描',o:'—',p:'0.02mm',q:1}]}
      }
    },
    qc: [
      {k:'IQC', h:'来料检验', p:'医疗级模具钢与标准件入厂全检，建材质与批次台账。'},
      {k:'IPQC', h:'过程检验', p:'洁净车间内各序首检+巡检，型腔尺寸在线监控。'},
      {k:'OQC', h:'模具终检', p:'试模样品与模具终检，附全尺寸检测报告与留样。'},
      {k:'CMM', h:'三坐标 / 3D 扫描', p:'HEXAGON / NIKON 对型腔全尺寸测量，精度 0.0012mm。'}
    ]
  };

  // ===================== 开发流程（区块二）8 语言文案：key=步骤号，title/desc（英文为主源） =====================
  var moldFlowCopy = {
    '1': {
      zh:{title:'DFM 分析', desc:'结合医疗法规做可制造性与风险分析，含生物相容材料选型。'},
      en:{title:'DFM Review', desc:'Manufacturability and risk analysis aligned with medical regulations, including biocompatible material selection.'},
      de:{title:'DFM-Prüfung', desc:'Fertigbarkeits- und Risikoanalyse gemäß medizinischen Regularien, einschließlich der Auswahl biokompatibler Materialien.'},
      ru:{title:'DFM-анализ', desc:'Анализ технологичности и рисков в соответствии с медицинскими нормами, включая подбор биосовместимых материалов.'},
      fr:{title:'Analyse DFM', desc:'Analyse de fabricabilité et de risques conforme aux réglementations médicales, incluant la sélection de matériaux biocompatibles.'},
      ja:{title:'DFM 分析', desc:'医療規制に沿った製造性・リスク分析を行い、生体適合材料を選定します。'},
      ko:{title:'DFM 분석', desc:'의료 규정에 맞춰 제조성·리스크를 분석하고 생체적합 소재를 선정합니다.'},
      es:{title:'Análisis DFM', desc:'Análisis de fabricabilidad y riesgos conforme a la normativa médica, incluida la selección de materiales biocompatibles.'}
    },
    '2': {
      zh:{title:'模具设计', desc:'3D 设计与模流仿真，优化浇口、冷却与洁净排气。'},
      en:{title:'Design & Sim', desc:'3D design and mold-flow simulation to optimize gating, cooling and clean venting.'},
      de:{title:'Konstruktion & Simulation', desc:'3D-Konstruktion und Formfüllsimulation zur Optimierung von Angusspunkten, Kühlung und sauberer Entlüftung.'},
      ru:{title:'Проектирование и моделирование', desc:'3D-проектирование и моделирование литья для оптимизации литников, охлаждения и чистой вентиляции.'},
      fr:{title:'Conception & simulation', desc:'Conception 3D et simulation d’écoulement pour optimiser l’injection, le refroidissement et l’éventage propre.'},
      ja:{title:'設計・シミュレーション', desc:'3D設計と成形流動解析により、ゲート・冷却・クリーンなベントを最適化します。'},
      ko:{title:'설계 · 시뮬레이션', desc:'3D 설계와 사출 유동 해석으로 게이트, 냉각, 청정 벤팅을 최적화합니다.'},
      es:{title:'Diseño y simulación', desc:'Diseño 3D y simulación de flujo para optimizar compuertas, refrigeración y venteo limpio.'}
    },
    '3': {
      zh:{title:'精密加工', desc:'型腔、电极 μm 级加工，洁净车间内成型。'},
      en:{title:'CNC / EDM', desc:'Micron-level machining of cavities and electrodes, with forming inside a cleanroom.'},
      de:{title:'Präzisionsbearbeitung', desc:'Mikrometergenaue Bearbeitung von Kavitäten und Elektroden, Formgebung im Reinraum.'},
      ru:{title:'Прецизионная обработка', desc:'Обработка формообразующих полостей и электродов с микронной точностью и формовка в чистом помещении.'},
      fr:{title:'Usinage de précision', desc:'Usinage au micron des empreintes et électrodes, avec formage en salle blanche.'},
      ja:{title:'精密加工', desc:'キャビティと電極をµm級で加工し、クリーンルーム内で成形します。'},
      ko:{title:'정밀 가공', desc:'캐비티와 전극을 µm 단위로 가공하고 클린룸 내에서 성형합니다.'},
      es:{title:'Mecanizado de precisión', desc:'Mecanizado a nivel de micras de cavidades y electrodos, con conformado en sala limpia.'}
    },
    '4': {
      zh:{title:'组装抛光', desc:'电极装配、镜面抛光与间隙调配。'},
      en:{title:'Assembly & Polish', desc:'Electrode assembly, mirror polishing and clearance adjustment.'},
      de:{title:'Montage & Polieren', desc:'Elektrodenmontage, Spiegelpolieren und Spaltabstimmung.'},
      ru:{title:'Сборка и полировка', desc:'Сборка электродов, зеркальная полировка и регулировка зазоров.'},
      fr:{title:'Assemblage & polissage', desc:'Assemblage des électrodes, polissage miroir et ajustement des jeux.'},
      ja:{title:'組立・研磨', desc:'電極の組み立て、鏡面研磨、クリアランス調整を行います。'},
      ko:{title:'조립 · 연마', desc:'전극 조립, 경면 폴리싱, 간극 조정을 수행합니다.'},
      es:{title:'Montaje y pulido', desc:'Ensamblaje de electrodos, pulido espejo y ajuste de holguras.'}
    },
    '5': {
      zh:{title:'试模调参', desc:'试模打样，优化工艺与外观，留样封样。'},
      en:{title:'Trial & Tune', desc:'Trial molding and sampling, optimizing process and appearance, with samples retained and sealed.'},
      de:{title:'Bemusterung & Optimierung', desc:'Probeschüsse und Bemusterung zur Optimierung von Prozess und Optik, mit zurückbehaltenen und versiegelten Mustern.'},
      ru:{title:'Пробная формовка и настройка', desc:'Пробная формовка и изготовление образцов, оптимизация процесса и внешнего вида, сохранение и опломбирование образцов.'},
      fr:{title:'Essais & réglage', desc:'Essais de moulage et échantillonnage, optimisation du procédé et de l’aspect, avec conservation et scellement des échantillons.'},
      ja:{title:'試作・調整', desc:'試作成形とサンプリングにより工程と外観を最適化し、サンプルを保管・封印します。'},
      ko:{title:'시사출 · 조정', desc:'시사출과 샘플링으로 공정과 외관을 최적화하고 샘플을 보관·봉인합니다.'},
      es:{title:'Pruebas y ajuste', desc:'Moldeo de prueba y muestreo, optimizando proceso y apariencia, con muestras retenidas y selladas.'}
    },
    '6': {
      zh:{title:'验证量产', desc:'模具安装/运行/性能确认，合规放行量产。'},
      en:{title:'IQ/OQ/PQ', desc:'Installation, operational and performance qualification, with compliant release to mass production.'},
      de:{title:'IQ/OQ/PQ', desc:'Installations-, Funktions- und Leistungsqualifizierung mit konformer Freigabe für die Serienproduktion.'},
      ru:{title:'IQ/OQ/PQ', desc:'Квалификация установки, функционирования и производительности с соответствующим допуском к серийному производству.'},
      fr:{title:'IQ/OQ/PQ', desc:'Qualification d’installation, opérationnelle et de performance, avec libération conforme vers la production en série.'},
      ja:{title:'IQ/OQ/PQ', desc:'据付・運転・性能の適格性を確認したうえで、適合と判断し量産へリリースします。'},
      ko:{title:'IQ/OQ/PQ', desc:'설치·운전·성능 적격성을 확인한 뒤 규정에 맞게 양산을 승인합니다.'},
      es:{title:'IQ/OQ/PQ', desc:'Cualificación de instalación, operacional y de desempeño, con liberación conforme a producción en serie.'}
    }
  };

  // ===================== 品质管控（区块四）8 语言文案：key=IQC/IPQC/OQC/CMM，title/desc/desc2（英文为主源） =====================
  var moldQcCopy = {
    IQC: {
      zh:{title:'来料检验', desc:'IQC 是医疗模具质量体系的第一道关口。所有入厂的模具钢、五金件与辅料，均依据图纸、材质证明与 AQL 标准逐项检验。', desc2:'我们核验材质证明、硬度、尺寸、表面状态与清洁度，将不合格物料在生产前拦截；全部检验记录归档留存，实现全程可追溯。不合格物料将隔离并拒收，以杜绝下游质量风险。'},
      en:{title:'Incoming Quality Control', desc:'IQC is the first gate of our medical mold quality system. All incoming mold steel, hardware components and auxiliary materials are inspected against drawings, material certificates and AQL standards.', desc2:'We verify material certification, hardness, dimension, surface condition and cleanliness to rule out non-conforming parts before production. All inspection records are archived for full traceability. Non-conforming materials will be isolated and rejected to avoid downstream quality risks.'},
      de:{title:'Wareneingangskontrolle', desc:'Die IQC ist das erste Tor unseres Qualitätssystems für medizinische Formen. Sämtlicher eingehender Formenstahl, Hardware-Komponenten und Hilfsmaterialien wird anhand von Zeichnungen, Materialzertifikaten und AQL-Standards geprüft.', desc2:'Wir verifizieren Materialzertifizierung, Härte, Abmessungen, Oberflächenzustand und Sauberkeit, um fehlerhafte Teile bereits vor der Produktion auszuschließen. Alle Prüfaufzeichnungen werden zur vollständigen Rückverfolgbarkeit archiviert. Nicht konformes Material wird isoliert und zurückgewiesen, um nachgelagerte Qualitätsrisiken zu vermeiden.'},
      ru:{title:'Входной контроль', desc:'IQC — первый рубеж нашей системы качества медицинских пресс-форм. Все поступающие формовочные стали, аппаратные компоненты и вспомогательные материалы проверяются по чертежам, сертификатам на материалы и стандартам AQL.', desc2:'Мы подтверждаем сертификацию материалов, твёрдость, размеры, состояние поверхности и чистоту, чтобы отсеять несоответствующие детали до начала производства. Все записи проверок архивируются для полной прослеживаемости. Несоответствующие материалы изолируются и отклоняются, чтобы исключить риски качества на последующих этапах.'},
      fr:{title:'Contrôle à réception', desc:'L’IQC est le premier poste de contrôle de notre système qualité pour moules médicaux. Tous les aciers pour moules, composants matériels et matières auxiliaires entrants sont contrôlés selon les plans, les certificats matière et les normes AQL.', desc2:'Nous vérifions la certification des matériaux, la dureté, les dimensions, l’état de surface et la propreté afin d’écarter les pièces non conformes avant la production. Tous les enregistrements d’inspection sont archivés pour une traçabilité complète. Les matériaux non conformes sont isolés et refusés afin d’éviter les risques qualité en aval.'},
      ja:{title:'受入検査', desc:'IQCは、当社の医療用金型品質システムにおける最初の関門です。入荷するすべての金型鋼材、ハードウェア部品、副資材を、図面・材料証明書・AQL基準に照らして検査します。', desc2:'材料証明、硬度、寸法、表面状態、清浄度を確認し、生産前に不適合部品を排除します。すべての検査記録をアーカイブし、完全なトレーサビリティを確保します。不適合材料は隔離・拒否し、後工程の品質リスクを回避します。'},
      ko:{title:'수입 검사', desc:'IQC는 당사 의료용 금형 품질 시스템의 첫 관문입니다. 입고되는 모든 금형강, 하드웨어 부품 및 보조 자재를 도면, 재료 증명서, AQL 기준에 따라 검사합니다.', desc2:'재료 인증, 경도, 치수, 표면 상태, 청결도를 확인하여 생산 전에 부적합 부품을 배제합니다. 모든 검사 기록을 보관하여 완전한 추적성을 확보하며, 부적합 자재는 격리·거부하여 후속 품질 리스크를 방지합니다.'},
      es:{title:'Control de recepción', desc:'El IQC es la primera barrera de nuestro sistema de calidad para moldes médicos. Todos los aceros para moldes, componentes y materiales auxiliares entrantes se inspeccionan según planos, certificados de material y estándares AQL.', desc2:'Verificamos la certificación del material, dureza, dimensiones, estado de la superficie y limpieza para descartar piezas no conformes antes de la producción. Todos los registros de inspección se archivan para una trazabilidad completa. Los materiales no conformes se aíslan y rechazan para evitar riesgos de calidad aguas abajo.'}
    },
    IPQC: {
      zh:{title:'过程检验', desc:'IPQC 在医疗模具制造过程中执行巡回检验，现场监控关键加工工序、尺寸精度、表面光洁度与清洁度。', desc2:'工艺参数对照图纸与医疗级要求逐一核查，偏差及时纠正以防批量缺陷；全部检验日志留档，实现全程可追溯。'},
      en:{title:'In-Process Quality Control', desc:'IPQC performs patrol inspection during medical mold manufacturing. We monitor key machining procedures, dimensional accuracy, surface finish and cleanliness on-site.', desc2:'Process parameters are checked against drawing and medical-grade requirements. Deviations are corrected promptly to prevent batch defects. All inspection logs are kept for full traceability.'},
      de:{title:'Prozesskontrolle', desc:'Die IPQC führt während der Fertigung medizinischer Formen Kontrollrundgänge durch. Wir überwachen vor Ort die wesentlichen Bearbeitungsschritte, Maßgenauigkeit, Oberflächengüte und Sauberkeit.', desc2:'Prozessparameter werden anhand von Zeichnung und medizinischen Anforderungen geprüft. Abweichungen werden umgehend korrigiert, um Serienfehler zu vermeiden. Alle Prüfprotokolle werden zur vollständigen Rückverfolgbarkeit aufbewahrt.'},
      ru:{title:'Контроль в процессе производства', desc:'IPQC выполняет плановый контроль в процессе производства медицинских пресс-форм. Мы контролируем ключевые операции обработки, точность размеров, качество поверхности и чистоту непосредственно на участке.', desc2:'Параметры процесса сверяются с чертежом и требованиями медицинского класса. Отклонения оперативно исправляются для предотвращения серийного брака. Все журналы контроля сохраняются для полной прослеживаемости.'},
      fr:{title:'Contrôle en cours de fabrication', desc:'L’IPQC réalise des contrôles itinérants pendant la fabrication des moules médicaux. Nous surveillons sur site les opérations d’usinage clés, la précision dimensionnelle, l’état de surface et la propreté.', desc2:'Les paramètres de procédé sont vérifiés par rapport aux plans et aux exigences de grade médical. Les écarts sont corrigés rapidement afin d’éviter les défauts en série. Tous les journaux de contrôle sont conservés pour une traçabilité complète.'},
      ja:{title:'工程内検査', desc:'IPQCは、医療用金型の製造工程において巡回検査を行います。主要な加工工程、寸法精度、表面仕上げ、清浄度を現場で監視します。', desc2:'工程パラメータを図面と医療グレード要件に照らして確認し、不良の一括発生を防ぐため逸脱を速やかに是正します。すべての検査ログを保管し、完全なトレーサビリティを確保します。'},
      ko:{title:'공정 검사', desc:'IPQC는 의료용 금형 제조 과정에서 순회 검사를 수행하며, 주요 가공 공정, 치수 정밀도, 표면 조도, 청결도를 현장에서 모니터링합니다.', desc2:'공정 파라미터를 도면과 의료등급 요건에 맞춰 점검하고, 일괄 불량을 방지하도록 편차를 즉시 시정합니다. 모든 검사 로그를 보관하여 완전한 추적성을 확보합니다.'},
      es:{title:'Control en proceso', desc:'El IPQC realiza inspecciones itinerantes durante la fabricación de moldes médicos. Supervisamos in situ los procedimientos de mecanizado clave, la precisión dimensional, el acabado superficial y la limpieza.', desc2:'Los parámetros del proceso se verifican frente a planos y requisitos de grado médico. Las desviaciones se corrigen de inmediato para evitar defectos en serie. Todos los registros de inspección se conservan para una trazabilidad completa.'}
    },
    OQC: {
      zh:{title:'模具终检', desc:'OQC 是医疗模具出货前的最终质量闸口，全面核验模具尺寸、表面状态、装配功能与文件完整性。', desc2:'全检覆盖试模记录、材质证明与包装合规；只有通过 OQC 的模具方可放行交付，全部记录归档以备追溯。'},
      en:{title:'Outgoing Quality Control', desc:'OQC is the final quality checkpoint before medical mold shipment. We comprehensively verify mold dimensions, surface condition, assembly function, and document completeness.', desc2:'Full inspection covers trial-out records, material certificates and packaging compliance. Only molds passing OQC can be released for delivery. All records are archived for traceability.'},
      de:{title:'Endkontrolle vor Auslieferung', desc:'Die OQC ist die letzte Qualitätsprüfung vor der Auslieferung medizinischer Formen. Wir überprüfen umfassend Formabmessungen, Oberflächenzustand, Montagefunktion und Vollständigkeit der Dokumentation.', desc2:'Die Endprüfung umfasst Bemusterungsprotokolle, Materialzertifikate und Verpackungskonformität. Nur Formen, die die OQC bestehen, werden zur Lieferung freigegeben. Alle Aufzeichnungen werden zur Rückverfolgbarkeit archiviert.'},
      ru:{title:'Выходной контроль', desc:'OQC — финальная точка контроля качества перед отгрузкой медицинских пресс-форм. Мы всесторонне проверяем размеры формы, состояние поверхности, сборочную функцию и полноту документации.', desc2:'Полная проверка охватывает протоколы пробной формовки, сертификаты на материалы и соответствие упаковки. К поставке допускаются только формы, прошедшие OQC. Все записи архивируются для прослеживаемости.'},
      fr:{title:'Contrôle final (avant expédition)', desc:'L’OQC est le dernier point de contrôle qualité avant l’expédition des moules médicaux. Nous vérifions de manière exhaustive les dimensions, l’état de surface, la fonction d’assemblage et l’exhaustivité des documents.', desc2:'Le contrôle final couvre les procès-verbaux d’essais, les certificats matière et la conformité de l’emballage. Seuls les moules passant l’OQC peuvent être libérés pour livraison. Tous les enregistrements sont archivés pour traçabilité.'},
      ja:{title:'出荷検査', desc:'OQCは、医療用金型の出荷前における最終の品質チェックポイントです。金型の寸法、表面状態、組立機能、書類の完全性を総合的に検証します。', desc2:'全数検査は試作記録、材料証明書、梱包の適合まで網羅します。OQCを通過した金型のみ出荷を許可し、すべての記録をトレーサビリティのためにアーカイブします。'},
      ko:{title:'출하 검사', desc:'OQC는 의료용 금형 출하 전 최종 품질 체크포인트입니다. 금형 치수, 표면 상태, 조립 기능, 문서 완전성을 종합적으로 검증합니다.', desc2:'전수 검사는 시사출 기록, 재료 증명서, 포장 적합성까지 포괄하며, OQC를 통과한 금형만 출하가 허용됩니다. 모든 기록은 추적성을 위해 보관됩니다.'},
      es:{title:'Control de salida', desc:'El OQC es el último punto de control de calidad antes del envío de moldes médicos. Verificamos de forma exhaustiva dimensiones, estado de la superficie, función de ensamblaje e integridad documental.', desc2:'La inspección final cubre los registros de prueba, certificados de material y conformidad del embalaje. Solo los moldes que superan el OQC pueden liberarse para entrega. Todos los registros se archivan para trazabilidad.'}
    },
    CMM: {
      zh:{title:'三坐标 / 3D 扫描', desc:'CMM 对医疗模具的型芯、型腔与关键零部件进行高精度尺寸测量。', desc2:'精确验证复杂 3D 几何、公差与形状精度是否符合图纸；测量报告生成并归档，实现全程可追溯，确保满足医疗级精度要求。'},
      en:{title:'Coordinate Measuring Machine', desc:'CMM delivers high-precision dimensional measurement for medical mold cores, cavities and critical components.', desc2:'It accurately verifies complex 3D geometries, tolerances and form accuracy against drawings. Measurement reports are generated and archived for full traceability, ensuring medical-grade precision requirements are met.'},
      de:{title:'Koordinatenmessmaschine', desc:'Die CMM ermöglicht hochpräzise Maßmessung von Formkernen, Kavitäten und kritischen Komponenten medizinischer Formen.', desc2:'Sie verifiziert komplexe 3D-Geometrien, Toleranzen und Formgenauigkeit anhand der Zeichnungen. Messberichte werden erstellt und archiviert (vollständige Rückverfolgbarkeit) und stellen so die Erfüllung medizinischer Präzisionsanforderungen sicher.'},
      ru:{title:'Координатно-измерительная машина', desc:'CMM обеспечивает высокоточные измерения размеров формообразующих знаков, полостей и ответственных компонентов медицинских пресс-форм.', desc2:'Она точно проверяет сложную 3D-геометрию, допуски и точность формы по чертежам. Протоколы измерений формируются и архивируются для полной прослеживаемости, гарантируя соблюдение требований медицинской точности.'},
      fr:{title:'Machine à mesurer tridimensionnelle', desc:'La CMM assure une mesure dimensionnelle de haute précision des noyaux, empreintes et composants critiques des moules médicaux.', desc2:'Elle vérifie avec précision les géométries 3D complexes, les tolérances et la précision de forme par rapport aux plans. Les rapports de mesure sont générés et archivés pour une traçabilité complète, garantissant le respect des exigences de précision de grade médical.'},
      ja:{title:'三次元測定機', desc:'CMMは、医療用金型のコア、キャビティ、重要部品に対して高精度な寸法測定を提供します。', desc2:'複雑な3D形状、公差、形状精度を図面と照合して正確に検証します。測定報告書を作成・アーカイブして完全なトレーサビリティを確保し、医療グレードの精度要件を満たします。'},
      ko:{title:'3차원 측정기', desc:'CMM은 의료용 금형의 코어, 캐비티 및 핵심 부품에 대해 고정밀 치수 측정을 제공합니다.', desc2:'복잡한 3D 형상, 공차, 형상 정밀도를 도면과 대조하여 정확히 검증하고, 측정 보고서를 생성·보관하여 완전한 추적성을 확보함으로써 의료등급 정밀도 요건을 충족합니다.'},
      es:{title:'Máquina de medición por coordenadas', desc:'La CMM ofrece medición dimensional de alta precisión para machos, cavidades y componentes críticos de moldes médicos.', desc2:'Verifica con precisión geometrías 3D complejas, tolerancias y exactitud de forma frente a planos. Los informes de medición se generan y archivan para una trazabilidad completa, garantizando el cumplimiento de los requisitos de precisión de grado médico.'}
    }
  };

  // 区块一：模具能力卡（互动折叠 + 照片轮播）
  var capAcc = document.getElementById('moldCapAcc');
  function moldLang(){ return (window.sessionStorage && sessionStorage.getItem('hondvo_lang')) || 'en'; }
  // 模具能力卡 8 语言文案表（按卡片 key 聚合；不在 i18n.js 内，随卡片数据就近维护）
  var moldCopy = {
    ivd: {
      zh:{title:'诊断与 IVD 耗材模具',desc:'用于体外诊断耗材的精密注塑模具，适用于快速检测卡、试剂盒和微流控医疗部件。',tags:['快速检测卡','试剂盒','微流控医疗部件']},
      en:{title:'Diagnostic & IVD Molds',desc:'Precision injection molds for IVD in-vitro diagnostic consumables, for rapid-test cassettes, reagent cartridges and microfluidic medical components.',tags:['Rapid-test cassettes','Reagent cartridges','Microfluidic medical components']},
      de:{title:'Formen für diagnostische IVD-Verbrauchsmaterialien',desc:'Präzisionsspritzgussformen für In-vitro-Diagnostik-Verbrauchsmaterialien, Schnelltestkassetten, Reagenzkartuschen und mikrofluidische Medizinprodukte.',tags:['Schnelltestkassetten','Reagenzkartuschen','Mikrofluidische Komponenten']},
      ru:{title:'Пресс-формы для диагностических IVD-расходных материалов',desc:'Прецизионные литьевые формы для расходных материалов для диагностики in vitro, кассет экспресс-тестов, картриджей с реагентами и микрофлюидных медицинских компонентов.',tags:['Кассеты экспресс-тестов','Картриджи с реагентами','Микрофлюидные компоненты']},
      fr:{title:'Moules pour consommables de diagnostic in vitro',desc:'Moules d’injection de précision pour consommables de diagnostic in vitro, cassettes de tests rapides, cartouches de réactifs et composants médicaux microfluidiques.',tags:['Cassettes de tests rapides','Cartouches de réactifs','Composants microfluidiques']},
      ja:{title:'IVD体外診断消耗品用金型',desc:'迅速検査カセット、試薬カートリッジ、マイクロ流体医療部品など、IVD体外診断消耗品向けの精密射出成形金型です。',tags:['迅速検査カセット','試薬カートリッジ','マイクロ流体部品']},
      ko:{title:'IVD 체외진단 소모품 금형',desc:'신속검사 카세트, 시약 카트리지 및 미세유체 의료 부품용 IVD 체외진단 소모품 정밀 사출 금형입니다.',tags:['신속검사 카세트','시약 카트리지','미세유체 부품']},
      es:{title:'Moldes para consumibles de diagnóstico in vitro',desc:'Moldes de inyección de precisión para consumibles de diagnóstico in vitro, casetes de pruebas rápidas, cartuchos de reactivos y componentes médicos microfluídicos.',tags:['Casetes de pruebas rápidas','Cartuchos de reactivos','Componentes microfluídicos']}
    },
    interv: {
      zh:{title:'介入与植入精密模具',desc:'面向介入与植入医疗器械部件的超精密注塑模具。型腔公差达微米级，适配植入级 PEEK 材料，适用于骨科植入物与微创介入器械部件，符合 ISO 13485 要求。',tags:['微米级公差','骨科植入物','微创介入部件']},
      en:{title:'Interventional & Implantable Molds',desc:'Ultra-precision injection molds for interventional & implantable medical parts. Micron-level cavity tolerance, compatible with implant-grade PEEK, ISO 13485 compliant for orthopedic implants and micro interventional instrument components.',tags:['Micron-level tolerance','Orthopedic implants','Micro interventional parts']},
      de:{title:'Formen für interventionelle und implantierbare Medizinprodukte',desc:'Hochpräzise Spritzgussformen für interventionelle und implantierbare Medizinprodukte. Kavitätentoleranz im Mikrometerbereich, kompatibel mit implantatgeeignetem PEEK, ISO 13485-konform für orthopädische Implantate und Komponenten mikrointerventioneller Instrumente.',tags:['Toleranz im µm-Bereich','Orthopädische Implantate','Mikrointerventionelle Teile']},
      ru:{title:'Пресс-формы для интервенционных и имплантируемых медицинских изделий',desc:'Сверхточные литьевые формы для интервенционных и имплантируемых медицинских изделий. Точность оформляющих полостей на уровне микрометров, совместимость с имплантационным PEEK, соответствие ISO 13485 для ортопедических имплантатов и деталей микроинтервенционных инструментов.',tags:['Точность в микронах','Ортопедические имплантаты','Микроинтервенционные детали']},
      fr:{title:'Moules pour dispositifs médicaux interventionnels et implantables',desc:'Moules d’injection ultra-précis pour dispositifs médicaux interventionnels et implantables. Tolérance d’empreinte micrométrique, compatible avec le PEEK de qualité implantable, conforme ISO 13485 pour les implants orthopédiques et les composants d’instruments micro-interventionnels.',tags:['Tolérance micrométrique','Implants orthopédiques','Composants micro-interventionnels']},
      ja:{title:'介入・インプラント医療部品用金型',desc:'介入・インプラント医療部品向けの超精密射出成形金型です。マイクロメートル級のキャビティ公差、インプラントグレード PEEK に対応、整形外科インプラントおよびマイクロ介入器具部品において ISO 13485 に適合します。',tags:['µm 級公差','整形外科インプラント','マイクロ介入部品']},
      ko:{title:'중재·이식형 의료 부품용 금형',desc:'중재·이식형 의료 부품용 초정밀 사출 금형입니다. 마이크로미터급 캐비티 공차, 임플란트 등급 PEEK 호환, 정형외과 임플란트 및 미세 중재 시술 기기 부품에 대한 ISO 13485 준수.',tags:['µm급 공차','정형외과 임플란트','미세 중재 부품']},
      es:{title:'Moldes para dispositivos médicos intervencionistas e implantables',desc:'Moldes de inyección de ultra precisión para dispositivos médicos intervencionistas e implantables. Tolerancia de cavidad micrométrica, compatible con PEEK de grado implantable, conforme a ISO 13485 para implantes ortopédicos y componentes de instrumentos microintervencionistas.',tags:['Tolerancia micrométrica','Implantes ortopédicos','Componentes microintervencionistas']}
    },
    drug: {
      zh:{title:'给药与药包模具',desc:'多腔阀浇口热流道结构，低污染洁净车间设计，适用于自动注射笔、鼻腔喷雾与药品包装部件；符合 GMP 与 ISO 13485 要求，支持大批量生产。',tags:['多腔热流道','自动注射笔','药品包装部件']},
      en:{title:'Drug Delivery & Packaging Molds',desc:'Multi-cavity valve-gate hot-runner, low-contamination clean-room design for auto-injector pens, nasal spray and pharmaceutical packaging parts, GMP & ISO 13485 compliant for high-volume production.',tags:['Multi-cavity hot runner','Auto-injector pens','Pharma packaging parts']},
      de:{title:'Formen für Arzneimittelabgabe und Pharmaverpackung',desc:'Mehrkavitäten-Heißkanal mit Nadelverschluss, kontaminationsarmes Reinraum-Design für Auto-Injektoren, Nasensprays und Pharmaverpackungsteile; GMP- und ISO 13485-konform für die Großserienfertigung.',tags:['Mehrkavitäten-Heißkanal','Auto-Injektoren','Pharmaverpackungsteile']},
      ru:{title:'Пресс-формы для доставки лекарств и фармацевтической упаковки',desc:'Многогнёздный горячеканальный блок с игольчатым запиранием, малоконтаминационное исполнение для чистых помещений: автоинъекторы, назальные спреи и детали фармацевтической упаковки; соответствие GMP и ISO 13485 для крупносерийного производства.',tags:['Многогнёздный горячий канал','Автоинъекторы','Детали фармупаковки']},
      fr:{title:'Moules pour administration de médicaments et emballage pharmaceutique',desc:'Canaux chauds multicavernes à obturation par aiguille, conception à faible contamination en salle blanche pour stylos auto-injecteurs, sprays nasaux et pièces d’emballage pharmaceutique ; conformes GMP et ISO 13485 pour la production à grande série.',tags:['Canaux chauds multicavernes','Auto-injecteurs','Pièces d’emballage pharma']},
      ja:{title:'薬剤投与・医薬包装用金型',desc:'多キャビティ・バルブゲートホットランナー、低汚染クリーンルーム設計。オートインジェクターペン、点鼻スプレー、医薬包装部品に対応し、量産向けに GMP・ISO 13485 に適合します。',tags:['多キャビティホットランナー','オートインジェクター','医薬包装部品']},
      ko:{title:'약물 전달·의약품 포장용 금형',desc:'다중 캐비티 밸브 게이트 핫러너, 저오염 클린룸 설계. 자동주입펜, 비강 스프레이 및 의약품 포장 부품에 적합하며 대량 생산을 위한 GMP 및 ISO 13485를 준수합니다.',tags:['다중 캐비티 핫러너','자동주입펜','의약품 포장 부품']},
      es:{title:'Moldes para administración de fármacos y envase farmacéutico',desc:'Canales calientes multicavidad con cierre por aguja, diseño de baja contaminación en sala limpia para bolígrafos autoinyectores, sprays nasales y piezas de envase farmacéutico; conformes con GMP e ISO 13485 para producción de gran volumen.',tags:['Canales calientes multicavidad','Autoinyectores','Piezas de envase farmacéutico']}
    },
    lsr: {
      zh:{title:'LSR 液态硅胶模具',desc:'适用于医疗硅胶件、密封件、婴儿奶嘴、护目镜、电子按键与汽车硅胶部件的注塑模具。支持多腔模具、冷流道系统与高精度型腔制造，满足洁净生产与医疗器械合规要求。',tags:['冷流道多腔','医疗硅胶件','密封件']},
      en:{title:'LSR Liquid Silicone Rubber Molds',desc:'Injection molds for medical silicone parts, seals, baby nipples, goggles, electronic keypads and automotive silicone components. Suitable for multi-cavity tooling, cold runner systems and high-precision cavity manufacturing, supporting clean production and medical device compliance.',tags:['Cold-runner multi-cavity','Medical silicone parts','Seals']},
      de:{title:'LSR-Flüssigsilikon-Formen',desc:'Spritzgussformen für medizinische Silikonteile, Dichtungen, Baby-Sauger, Brillen, elektronische Tastenfelder und Automotive-Silikonkomponenten. Geeignet für Mehrkavitäten-Werkzeuge, Kaltkanalsysteme und hochpräzise Kavitätenfertigung – für saubere Produktion und Konformität mit Medizinprodukten.',tags:['Kaltkanal-Mehrkavität','Medizinische Silikonteile','Dichtungen']},
      ru:{title:'Пресс-формы для жидкого силикона (LSR)',desc:'Литьевые формы для медицинских силиконовых деталей, уплотнений, детских сосок, очков, электронных клавиатур и автомобильных силиконовых компонентов. Подходят для многогнёздной оснастки, холодноканальных систем и высокоточной обработки полостей, обеспечивая чистое производство и соответствие требованиям к медицинским изделиям.',tags:['Холодноканальная многогнёздная','Медицинские силиконовые детали','Уплотнения']},
      fr:{title:'Moules en silicone liquide (LSR)',desc:'Moules d’injection pour pièces médicales en silicone, joints, tétines, lunettes, claviers électroniques et composants automobiles en silicone. Adaptés aux outillages multicavernes, aux systèmes à canal froid et à la fabrication de cavités de haute précision, pour une production propre et la conformité aux dispositifs médicaux.',tags:['Multicaverne canal froid','Pièces médicales en silicone','Joints']},
      ja:{title:'LSR 液状シリコーン金型',desc:'医療用シリコーン部品、シール、乳首、ゴーグル、電子キーパッド、自動車用シリコーン部品向けの射出成形金型です。多キャビティ金型、コールドランナーシステム、高精度キャビティ加工に対応し、クリーン生産と医療機器コンプライアンスを支援します。',tags:['コールドランナー多キャビティ','医療用シリコーン部品','シール']},
      ko:{title:'LSR 액상 실리콘 금형',desc:'의료용 실리콘 부품, 씰, 젖병 젖꼭지, 고글, 전자 키패드 및 자동차용 실리콘 부품용 사출 금형입니다. 다중 캐비티 금형, 콜드 러너 시스템, 고정밀 캐비티 가공에 적합하며 청정 생산과 의료기기 규정 준수를 지원합니다.',tags:['콜드 러너 다중 캐비티','의료용 실리콘 부품','씰']},
      es:{title:'Moldes de silicona líquida (LSR)',desc:'Moldes de inyección para piezas médicas de silicona, juntas, tetinas, gafas, teclados electrónicos y componentes de silicona para automoción. Adecuados para utillajes multicavidad, sistemas de canal frío y fabricación de cavidades de alta precisión, con soporte para producción limpia y cumplimiento de dispositivos médicos.',tags:['Multicavidad canal frío','Piezas médicas de silicona','Juntas']}
    }
  };
  // 徽标单位随语言本地化
  var MOLD_BADGE = {zh:'图', en:'photos', de:'Fotos', ru:'фото', fr:'photos', ja:'点', ko:'장', es:'fotos'};
  function moldCopyFor(key, lang){ var m = key ? moldCopy[key] : null; return m ? (m[lang] || m.en || null) : null; }

  /* ═══════════ 2026-11-19 v3：每个品类一块「图在上、文案在下」 ═══════════
     产品页三个 Tab（Browse / Discover / Application Areas）与模具中心共用。
     交互契约（用户逐条确认）：
       · 常驻界面**没有**左右箭头、没有 01/04 序号、没有 1/3 页码
       · 图片左右各一个**隐形热区**，hover 才淡入提示；点左一张上一张、点右一张下一张
       · 自动切换 3 秒；悬停整块暂停，移开继续
       · **每张图带自己的描述**（切图时描述/标签同步换），不是一组图共用一个泛描述
     ⚠️ 动态插入的元素不加 .reveal —— 否则永远停在 opacity:0（2026-10 踩过）。 */
  function buildFlow(host, blocks){
    if(!host) return;
    var lang = (window.sessionStorage && sessionStorage.getItem('hondvo_lang')) || 'en';

    /* 描述既可以是内嵌 {zh,en}，也可以是 i18n 键（8 语言齐，推荐）。
       后台「翻译中心」新增键后随一键上线写进 i18n.js / 语言包。 */
    function local(v){
      if(v == null) return '';
      if(typeof v === 'string'){
        /* i18n.js 用 const 挂在全局词法作用域（不是 window 属性），必须直接引用 */
        if(typeof I18N !== 'undefined' && I18N && I18N[v]) return String(I18N[v][lang] || I18N[v].en || I18N[v].zh || '');
        return v;
      }
      return String(v[lang] || v.en || v.zh || '');
    }
    /* 标签取值：历史数据是内嵌 [{zh,en},…]（只有 2 语言，6 个语言站显示英文），
       2026-11-20 起改成 i18n 键（值形如 "Infusion pumps,Syringes,Seals"）。
       两种都兼容 —— 否则旧数据会渲染成 [object Object]。 */
    function tagList(v){
      if(v == null || v === '') return [];
      if(typeof v === 'string'){
        var s = local(v);
        return s ? String(s).split(',').map(function(x){ return x.trim(); }).filter(Boolean) : [];
      }
      if(Object.prototype.toString.call(v) === '[object Array]'){
        return v.map(function(t){ return local(t); }).filter(Boolean);
      }
      return [];
    }
    function tagHtml(v){
      return tagList(v).map(function(t){ return '<span>'+esc(t)+'</span>'; }).join('');
    }
    function srcOf(p){ return typeof p === 'string' ? p : String((p && p.src) || ''); }

    host.innerHTML = blocks.map(function(b){
      var photos = (b.photos && b.photos.length) ? b.photos : [];
      if(!photos.length) return '';
      var slides = photos.map(function(p, i){
        return '<div class="fb-slide'+(i===0?' on':'')+'"><img src="'+esc(srcOf(p))+'" alt="'+esc(b.title)+' '+(i+1)+'"></div>';
      }).join('');
      var zones = photos.length > 1
        ? '<button type="button" class="fb-zone prev" aria-label="上一张"></button>'
          + '<button type="button" class="fb-zone next" aria-label="下一张"></button>'
        : '';
      var dots = photos.length > 1
        ? '<div class="fb-dots">' + photos.map(function(_, i){
            return '<i data-i="'+i+'"'+(i===0?' class="on"':'')+'></i>';
          }).join('') + '</div>'
        : '';
      var first = photos[0];
      var tgv = (first && first.tags) || b.tags;
      return '<div class="flow-block"'+(b.id?' id="'+esc(b.id)+'"':'')+'>'
        + '<figure class="fb-figure"><div class="fb-stage">'+slides+zones+'</div>'+dots+'</figure>'
        + '<div class="fb-body">'
        +   '<h3>'+esc(b.title)+'</h3>'
        +   '<p class="fb-desc">'+esc(local(first && first.desc) || b.desc || '')+'</p>'
        +   '<div class="fb-tags">'+tagHtml(tgv)+'</div>'
        + '</div></div>';
    }).join('');

    host.querySelectorAll('.flow-block').forEach(function(block, bi){
      var slides = block.querySelectorAll('.fb-slide');
      var dots = block.querySelectorAll('.fb-dots i');
      var descEl = block.querySelector('.fb-desc');
      var tagsEl = block.querySelector('.fb-tags');
      var photos = blocks[bi].photos || [];
      var i = 0, timer = null;

      function paint(){
        slides.forEach(function(el, idx){ el.classList.toggle('on', idx===i); });
        dots.forEach(function(el, idx){ el.classList.toggle('on', idx===i); });
        var p = photos[i] || {};
        var d = local(p.desc) || blocks[bi].desc || '';
        if(descEl) descEl.textContent = d;
        var tgv2 = p.tags || blocks[bi].tags;
        if(tagsEl) tagsEl.innerHTML = tagHtml(tgv2);
      }
      function go(n){ i = (i+n+slides.length) % slides.length; paint(); }
      function play(){ stop(); timer = setInterval(function(){ go(1); }, 3000); }
      function stop(){ if(timer){ clearInterval(timer); timer = null; } }

      var prev = block.querySelector('.fb-zone.prev'), next = block.querySelector('.fb-zone.next');
      if(prev) prev.addEventListener('click', function(){ go(-1); play(); });
      if(next) next.addEventListener('click', function(){ go(1); play(); });
      dots.forEach(function(d){ d.addEventListener('click', function(){ i = +d.dataset.i; paint(); play(); }); });

      block.addEventListener('mouseenter', stop);
      block.addEventListener('mouseleave', play);
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(slides.length > 1 && !reduce) play();
    });
  }
  /* renderProdAcc 在另一个 IIFE 里（产品页 tab 逻辑），跨作用域只能走全局 */
  window.HONDVO_buildFlow = buildFlow;

  /* 2026-11-27 M4：模具能力卡已入库，官网读发布产物 assets/data/mold-cards.json。
     读不到 / 结构异常 ⇒ 继续用下面的 MOLD.caps + moldCopy 静态兜底。 */
  var MOLDP = null;

  function renderMoldCaps(){
    if(!capAcc) return;
    var lang=moldLang();
    var blocks = (MOLDP && MOLDP.items && MOLDP.items.length)
      ? MOLDP.items.map(function(it){
          /* 产物已按 8 语言给全（缺译由后端回落源语言），这里只需挑当前语言 */
          var t = (it.texts && (it.texts[lang] || it.texts.en)) || {};
          return {
            id: 'mold-cap-' + it.slug,    // 与静态结构同一套锚点
            title: t.title || '',
            desc: t.desc || '',
            tags: Array.isArray(t.tags) ? t.tags : [],
            photos: Array.isArray(it.photos) ? it.photos : []
          };
        })
      : MOLD.caps.map(function(c){
          var copy = moldCopyFor(c.key, lang);
          return {
            id: 'mold-cap-' + c.key,          // 保留导航下拉的稳定锚点
            title: copy ? copy.title : c.zh,
            desc: copy ? copy.desc : c.desc,
            tags: copy ? copy.tags : c.tags,
            photos: c.photos || []
          };
        });
    buildFlow(capAcc, blocks);
  }
  renderMoldCaps();
  document.addEventListener('hondvo:lang', renderMoldCaps);

  /* 能力卡产物：拿到就用，拿不到保持静态 4 张（同设备表的兜底口径） */
  (function loadMoldData(){
    if(typeof fetch !== 'function') return;
    fetch('assets/data/mold-cards.json', { cache: 'no-cache' })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(j){
        if(!j || !j.items || !j.items.length) return;
        MOLDP = j;
        renderMoldCaps();
      })
      .catch(function(){ /* 保留静态兜底 */ });
  })();
  // 2026-11-19：模具中心改为独立轮播，原「点缩略图开灯箱」的委托已无对应节点，移除。

  // 区块三：加工设备（互斥折叠 + 表格），徽标 = 数量求和（2026-09-04 迁移：模具中心 → 资质实力页）
  // 2026-10-05：完整 i18n 化 —— 分类标题 / 表头 / 机器类型 / 产地 / 单位 / 占位随语言切换；折叠头去「中英混排」
  var equipCopy = {
    cnc:{zh:'CNC 数控加工设备',en:'CNC Machining Centers',de:'CNC-Bearbeitungszentren',ru:'Обрабатывающие центры с ЧПУ',fr:'Centres d’usinage CNC',ja:'CNC マシニングセンタ',ko:'CNC 머시닝 센터',es:'Centros de mecanizado CNC'},
    edm:{zh:'EDM 电火花加工设备',en:'EDM Machines',de:'Funkenerosionsmaschinen',ru:'Электроэрозионные станки',fr:'Machines d’électro-érosion',ja:'放電加工機',ko:'방전가공기',es:'Máquinas de electroerosión'},
    wire:{zh:'线切割设备',en:'Wire-Cut EDM',de:'Drahterodiermaschinen',ru:'Проволочно-вырезные станки',fr:'Découpe par électro-érosion à fil',ja:'ワイヤ放電加工機',ko:'와이어 컷 방전가공기',es:'Electroerosión por hilo'},
    grinder:{zh:'精密磨床设备',en:'Precision Grinders',de:'Präzisionsschleifmaschinen',ru:'Прецизионные шлифовальные станки',fr:'Rectifieuses de précision',ja:'精密研削盤',ko:'정밀 연삭기',es:'Rectificadoras de precisión'},
    injection:{zh:'注塑机',en:'Injection Molding Machines',de:'Spritzgießmaschinen',ru:'Термопластавтоматы',fr:'Presses à injecter',ja:'射出成形機',ko:'사출 성형기',es:'Máquinas de inyección'},
    qc:{zh:'品质检测设备',en:'Quality Inspection Equipment',de:'Qualitätsprüfgeräte',ru:'Оборудование контроля качества',fr:'Équipement de contrôle qualité',ja:'品質検査設備',ko:'품질 검사 장비',es:'Equipos de inspección de calidad'}
  };
  var equipTerm = {
    '坐标磨':{zh:'坐标磨',en:'Jig Grinder',de:'Koordinatenschleifmaschine',ru:'Координатно-шлифовальный',fr:'Rectifieuse à coordonnées',ja:'ジグ研削盤',ko:'지그 연삭기',es:'Rectificadora de coordenadas'},
    'CNC车床':{zh:'CNC 车床',en:'CNC Lathe',de:'CNC-Drehmaschine',ru:'Токарный с ЧПУ',fr:'Tour CNC',ja:'CNC旋盤',ko:'CNC 선반',es:'Torno CNC'},
    '数控磨床':{zh:'数控磨床',en:'CNC Grinder',de:'CNC-Schleifmaschine',ru:'Шлифовальный с ЧПУ',fr:'Rectifieuse CNC',ja:'CNC研削盤',ko:'CNC 연삭기',es:'Rectificadora CNC'},
    '五轴龙门':{zh:'五轴龙门',en:'5-Axis Gantry',de:'5-Achs-Portal',ru:'5-осевой портальный',fr:'Portique 5 axes',ja:'5軸ガントリー',ko:'5축 갠트리',es:'Pórtico de 5 ejes'},
    '高速CNC':{zh:'高速 CNC',en:'High-Speed CNC',de:'Hochgeschwindigkeits-CNC',ru:'Высокоскоростной ЧПУ',fr:'CNC haute vitesse',ja:'高速CNC',ko:'고속 CNC',es:'CNC de alta velocidad'},
    'CNC':{zh:'CNC',en:'CNC',de:'CNC',ru:'ЧПУ',fr:'CNC',ja:'CNC',ko:'CNC',es:'CNC'},
    '五轴CNC':{zh:'五轴 CNC',en:'5-Axis CNC',de:'5-Achs-CNC',ru:'5-осевой ЧПУ',fr:'CNC 5 axes',ja:'5軸CNC',ko:'5축 CNC',es:'CNC de 5 ejes'},
    '龙门':{zh:'龙门',en:'Gantry',de:'Portal',ru:'Портальный',fr:'Portique',ja:'ガントリー',ko:'갠트리',es:'Pórtico'},
    'CNC铣':{zh:'CNC 铣',en:'CNC Milling',de:'CNC-Fräsen',ru:'Фрезерный с ЧПУ',fr:'Fraisage CNC',ja:'CNCフライス',ko:'CNC 밀링',es:'Fresado CNC'},
    '成型机':{zh:'成型机',en:'Sinker EDM',de:'Senkerodiermaschine',ru:'Прошивочный электроэрозионный',fr:'Enfonçage par EDM',ja:'形彫放電加工機',ko:'형조 방전가공기',es:'Electroerosión por penetración'},
    '慢走丝':{zh:'慢走丝',en:'Wire EDM',de:'Drahterosion',ru:'Проволочно-электроэрозионный',fr:'Électro-érosion à fil',ja:'ワイヤ放電加工機',ko:'와이어 방전가공기',es:'Electroerosión por hilo'},
    '精密磨床':{zh:'精密磨床',en:'Precision Grinder',de:'Präzisionsschleifmaschine',ru:'Прецизионный шлифовальный',fr:'Rectifieuse de précision',ja:'精密研削盤',ko:'정밀 연삭기',es:'Rectificadora de precisión'},
    '电动':{zh:'电动',en:'Electric',de:'Elektrisch',ru:'Электрический',fr:'Électrique',ja:'電動',ko:'전동',es:'Eléctrica'},
    '通用':{zh:'通用',en:'General Purpose',de:'Universal',ru:'Универсальный',fr:'Standard',ja:'汎用',ko:'범용',es:'Uso general'},
    '立式':{zh:'立式',en:'Vertical',de:'Vertikal',ru:'Вертикальный',fr:'Verticale',ja:'竪型',ko:'수직형',es:'Vertical'},
    '液态硅胶专用':{zh:'液态硅胶专用',en:'LSR Dedicated',de:'LSR-spezifisch',ru:'Для LSR',fr:'Dédié LSR',ja:'LSR専用',ko:'LSR 전용',es:'Exclusivo LSR'},
    'CMM+3D扫描':{zh:'CMM + 3D 扫描',en:'CMM + 3D Scan',de:'CMM + 3D-Scan',ru:'КИМ + 3D-скан',fr:'CMM + scan 3D',ja:'CMM + 3Dスキャン',ko:'CMM + 3D 스캔',es:'CMM + escaneo 3D'},
    'CMM':{zh:'CMM',en:'CMM',de:'KMG',ru:'КИМ',fr:'CMM',ja:'CMM',ko:'CMM',es:'CMM'},
    '2.5D CMM':{zh:'2.5D CMM',en:'2.5D CMM',de:'2.5D-KMG',ru:'2.5D КИМ',fr:'CMM 2.5D',ja:'2.5D CMM',ko:'2.5D CMM',es:'CMM 2.5D'},
    '手持3D扫描':{zh:'手持 3D 扫描',en:'Handheld 3D Scanner',de:'Handheld-3D-Scanner',ru:'Ручной 3D-сканер',fr:'Scanner 3D portable',ja:'ハンディ3Dスキャナ',ko:'휴대용 3D 스캐너',es:'Escáner 3D portátil'}
  };
  var equipOrigin = {
    '瑞士':{zh:'瑞士',en:'Switzerland',de:'Schweiz',ru:'Швейцария',fr:'Suisse',ja:'スイス',ko:'스위스',es:'Suiza'},
    '日本':{zh:'日本',en:'Japan',de:'Japan',ru:'Япония',fr:'Japon',ja:'日本',ko:'일본',es:'Japón'},
    '德国':{zh:'德国',en:'Germany',de:'Deutschland',ru:'Германия',fr:'Allemagne',ja:'ドイツ',ko:'독일',es:'Alemania'},
    '美国':{zh:'美国',en:'USA',de:'USA',ru:'США',fr:'États-Unis',ja:'アメリカ',ko:'미국',es:'EE. UU.'},
    '台湾':{zh:'中国台湾',en:'Taiwan, China',de:'Taiwan, China',ru:'Тайвань, Китай',fr:'Taïwan, Chine',ja:'中国台湾',ko:'중국 대만',es:'Taiwán, China'},
    '中国':{zh:'中国',en:'China',de:'China',ru:'Китай',fr:'Chine',ja:'中国',ko:'중국',es:'China'},
    '—':{zh:'—',en:'—',de:'—',ru:'—',fr:'—',ja:'—',ko:'—',es:'—'}
  };
  var equipUi = {
    headModel:{zh:'设备 / Model',en:'Model',de:'Modell',ru:'Модель',fr:'Modèle',ja:'機種',ko:'모델',es:'Modelo'},
    headOrigin:{zh:'产地',en:'Origin',de:'Herkunft',ru:'Происхождение',fr:'Origine',ja:'原産地',ko:'원산지',es:'Origen'},
    headSpec:{zh:'精度 / 吨位',en:'Accuracy / Tonnage',de:'Genauigkeit / Tonnage',ru:'Точность / Тоннаж',fr:'Précision / Tonnage',ja:'精度 / トン数',ko:'정밀도 / 톤수',es:'Precisión / Tonelaje'},
    headQty:{zh:'数量',en:'Qty',de:'Menge',ru:'Кол-во',fr:'Qté',ja:'数量',ko:'수량',es:'Cant.'},
    headPhoto:{zh:'图片',en:'Photo',de:'Foto',ru:'Фото',fr:'Photo',ja:'写真',ko:'사진',es:'Foto'},
    unit:{zh:'台',en:'units',de:'Stk.',ru:'шт.',fr:'unités',ja:'台',ko:'대',es:'uds.'},
    photoPh:{zh:'Equipment photo',en:'Equipment photo',de:'Gerätefoto',ru:'Фото оборудования',fr:'Photo de l’équipement',ja:'設備写真',ko:'장비 사진',es:'Foto del equipo'}
  };
  function equipPick(map, key, lang){ var e = map[key]; return e ? (e[lang] || e.en || e.zh || key) : key; }
  /* 2026-11-27 M4：设备表改由后台维护，发布产物 assets/data/equipment.json 覆盖静态数据。
     读不到/解析失败一律保留 MOLD.equip 静态 44 台 —— 官网不能因为一个 JSON 挂掉。 */
  var EQUIP = null;
  function equipSrc(){ return EQUIP || MOLD.equip; }
  function normalizeEquip(j){
    if(!j || !j.order || !j.order.length || !j.data) return null;
    var order=[], data={};
    j.order.forEach(function(code){
      var g=j.data[code]; if(!g || !g.items || !g.items.length) return;
      order.push(code);
      data[code]={ zh:g.name||code, en:g.nameEn||g.name||code, items:g.items.map(function(it){
        return { n:it.name, id:it.slug, m:it.model||'', o:it.origin||'', p:it.precision||'', q:it.qty };
      })};
    });
    return order.length ? { order:order, data:data } : null;
  }
  var eqAcc = document.getElementById('qualEqAcc');
  function renderEquipment(){
    if(!eqAcc) return;
    var lang = moldLang();
    function T(map,key){ return equipPick(map, key, lang); }
    function U(k){ return equipPick(equipUi, k, lang); }
    // 语言切换整块重建：记录并还原展开态
    var openEl = eqAcc.querySelector('.eq-item.open');
    var openIdx = openEl ? Array.prototype.indexOf.call(eqAcc.children, openEl) : -1;
    eqAcc.innerHTML = '';
    equipSrc().order.forEach(function(key){
      var c = equipSrc().data[key];
      var title = equipPick(equipCopy, key, lang) || c.zh;
      var total = c.items.reduce(function(s,d){ return s + (parseInt(d.q,10)||1); }, 0);
      /* 2026-11-19 市场部：抽屉内由「五列表格」改为「名称在上、图片在下」的卡片轨道。 */
      var rows = c.items.map(function(d, di){
        return '<article class="eq-card" role="button" tabindex="0" data-j="'+di+'" aria-label="查看 '+esc(d.n)+' 详情">'
          + '<div class="eq-nm">'+esc(d.n)+'</div>'
          + '<div class="eq-ph" data-ph="'+esc(U('photoPh'))+'">'
          +   '<img loading="lazy" src="images/equip/'+esc(d.id)+'.webp" alt="'+esc(d.n)+'" onerror="this.parentNode.classList.add(\'no-img\');this.remove()">'
          + '</div>'
          + '<div class="eq-meta"><span>'+esc(T(equipTerm,d.m)||'')+'</span><span>'+esc(d.p||'')+'</span></div>'
          + '<div class="eq-org">'+esc(T(equipOrigin,d.o)||'')+'</div>'
          + '</article>';
      }).join('');
      var item = document.createElement('div');
      item.className = 'eq-item';
      item.setAttribute('data-acc-item', '1');
      item.id = 'qual-eq-' + key;   // 稳定锚点：资质实力页·加工与检测设备（导航下拉用）
      item.dataset.eq = key;        // 详情弹层据此取 MOLD.equip.data[key]
      item.innerHTML = '<div class="eq-head" data-acc-head="1"><span class="eq-dot"></span><span class="t-zh">'+esc(title)+'</span><span class="eq-badge">'+total+' '+esc(U('unit'))+'</span><span class="eq-chev">&#9656;</span></div><div class="eq-body"><div class="eq-rail">'+rows+'</div></div>';
      eqAcc.appendChild(item);
      var rail = item.querySelector('.eq-rail');
      if(rail){
        rail.dataset.k = 'eq-' + key;
        /* ⚠️ 展开动画 0.38s 后才开始滚；这段宽限用来吃掉「点抽屉头时鼠标正好落在轨道上」
           而误触发 mouseenter → 立刻暂停的假死现象。宽限内的 mouseenter 一律忽略。 */
        rail.dataset.readyAt = '0';
        rail.addEventListener('mouseenter', function(){
          if(Date.now() - Number(rail.dataset.readyAt || 0) < 500) return;
          eqRailStop('eq-' + key);
        });
        rail.addEventListener('mouseleave', function(){ if(item.classList.contains('open')) eqRailStart(rail, 'eq-' + key); });
      }
    });
    /* 2026-11-20：默认展开第一个分类。
       之前 6 个抽屉全收起 ⇒ 进页面只看到一排折叠条，轨道即使能滚也没人看得见，
       于是被反复反馈"这里不滚动"（前两次都在修滚动本身，方向错了）。
       只默认开一条，仍守住"同一时刻最多一条轨道在动"的性能前提。 */
    var _autoOpen = openIdx > -1 ? openIdx : 0;
    if(eqAcc.children[_autoOpen]) eqAcc.children[_autoOpen].classList.add('open');
    window.setTimeout(syncEqRails, 0);
  }
  renderEquipment();
  document.addEventListener('hondvo:lang', renderEquipment);

  /* 2026-11-27 M4：设备表已入库，官网读发布产物 assets/data/equipment.json。
     拿不到 / 解析失败 / 结构为空 ⇒ 继续用上面的静态 44 台（官网不能因为一个 JSON 挂掉）。 */
  (function loadEquipData(){
    if(typeof fetch !== 'function') return;
    fetch('assets/data/equipment.json', { cache: 'no-cache' })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(j){
        var n = normalizeEquip(j);
        if(!n) return;
        EQUIP = n;
        renderEquipment();
      })
      .catch(function(){ /* 保留静态兜底 */ });
  })();

  /* 抽屉展开后才滚动；切换/收起立即停 —— 同一时刻最多一条轨道在动（44 张卡不一起跑）。
     2026-11-19：改为无缝循环 —— 克隆一份卡片接在后面，越过一份宽度就折回，
     视觉上永远不「到头停一下再跳回」。 */
  var eqTickers = {};

  function eqEnsureLoop(rail){
    if(rail.dataset.loop) return;
    var n = rail.children.length;
    if(!n) return;
    var first = rail.children[0], last = rail.children[n-1];
    var contentW = (last.offsetLeft + last.offsetWidth) - first.offsetLeft;
    if(contentW <= rail.clientWidth + 4){ rail.dataset.loop = 'full'; return; }  // 放得下就没得滚
    rail.dataset.n = String(n);
    rail.insertAdjacentHTML('beforeend',
      rail.innerHTML.replace(/<article class="eq-card">/g, '<article class="eq-card" aria-hidden="true">'));
    rail.dataset.loop = '1';
  }
  function eqCycle(rail){
    var n = +rail.dataset.n || 0;
    if(!n || rail.children.length <= n) return 0;
    return rail.children[n].offsetLeft - rail.children[0].offsetLeft;
  }

  /* 2026-11-20：设备轨道速度与证书自动轮播对齐（certs.js 是每 32ms 推 2px ≈ 62.5px/s）。
     用户反馈"太快了，做到跟证书一样就行"——原先按帧累加 2px，帧率高时能跑到 180px/s。
     改成**按时间推进**：不管 60Hz 还是 144Hz，都是 62px/s。 */
  var EQ_SPEED = 62;   // px/s
  function eqRailStart(rail, key){
    if(eqTickers[key] && eqTickers[key].on) return;
    var st = eqTickers[key] = { on: true, acc: 0, last: null };
    (function tick(ts){
      if(!st.on) return;
      if(st.last == null) st.last = ts;
      /* 上限 120ms：标签页切回来时 rAF 的时间差会很大，不夹住会"跳"一大段 */
      var dt = Math.max(0, Math.min(ts - st.last, 120));
      st.last = ts;
      st.acc += EQ_SPEED * dt / 1000;
      var step = Math.floor(st.acc);
      if(step){
        st.acc -= step;
        rail.scrollLeft += step;
        var cyc = eqCycle(rail);
        if(cyc > 0 && rail.scrollLeft >= cyc) rail.scrollLeft -= cyc;   // 两段内容相同，折回无接缝
      }
      requestAnimationFrame(tick);
    })(0);
  }
  function eqRailStop(key){ if(eqTickers[key]) eqTickers[key].on = false; }
  function syncEqRails(){
    if(!eqAcc) return;
    Array.prototype.forEach.call(eqAcc.children, function(item, idx){
      var rail = item.querySelector('.eq-rail');
      if(!rail) return;
      var key = rail.dataset.k || ('eq-' + idx);
      rail.dataset.k = key;
      if(item.classList.contains('open')){
        window.setTimeout(function(){
          if(!item.classList.contains('open')) return;
          eqEnsureLoop(rail);
          rail.dataset.readyAt = String(Date.now());
          eqRailStart(rail, key);
        }, 250);
      }
      else eqRailStop(key);
    });
  }
  /* ── 设备卡片详情弹层（2026-11-19 v3）：左图右文，点卡片打开 ── */
  var eqDetail = document.createElement('div');
  eqDetail.className = 'eq-detail';
  eqDetail.setAttribute('aria-hidden', 'true');
  eqDetail.innerHTML = '<div class="eqd-mask"></div>'
    + '<div class="eqd-box" role="dialog" aria-modal="true" aria-labelledby="eqdTitle">'
    + '<button type="button" class="eqd-close" aria-label="关闭设备详情">×</button>'
    + '<div class="eqd-photo"><img alt=""><span class="eqd-ph">Equipment photo</span></div>'
    + '<div class="eqd-info"><span class="eqd-kicker"></span><h3 id="eqdTitle"></h3>'
    + '<dl class="eqd-facts"></dl><p class="eqd-desc"></p></div></div>';
  document.body.appendChild(eqDetail);

  function closeEqDetail(){
    eqDetail.classList.remove('open');
    eqDetail.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function openEqDetail(gkey, di){
    var gdata = equipSrc().data[gkey];
    var d = gdata && gdata.items[di];
    if(!d) return;
    var lang = moldLang();
    function T(map, k){ return equipPick(map, k, lang); }
    var type = T(equipTerm, d.m) || '';
    var origin = T(equipOrigin, d.o) || '';
    var spec = d.p || '—';
    var qty = parseInt(d.q, 10) || 1;
    var intro = lang === 'zh'
      ? d.n + ' 为' + (origin && origin !== '—' ? origin + '的' : '') + type + '，精度 ' + spec
        + '，现场配置 ' + qty + ' 台。设备用于精密模具型腔加工与医疗注塑件量产，纳入 ISO 13485 体系内的保养与校准管理。'
      : d.n + ' is a ' + type + (origin && origin !== '—' ? ' from ' + origin : '')
        + ', accuracy ' + spec + ', ' + qty + (qty === 1 ? ' unit' : ' units')
        + ' in service. It supports precision mold cavity machining'
        + ' and volume medical molding under an ISO 13485 maintenance and calibration program.';

    var img = eqDetail.querySelector('.eqd-photo img');
    var ph = eqDetail.querySelector('.eqd-photo');
    img.src = 'images/equip/' + esc(d.id) + '.webp';
    img.alt = d.n;
    img.style.display = '';
    ph.classList.remove('no-img');
    img.onerror = function(){ ph.classList.add('no-img'); img.style.display = 'none'; };
    eqDetail.querySelector('.eqd-kicker').textContent = T(equipCopy, gkey) || gdata.zh || '';
    eqDetail.querySelector('#eqdTitle').textContent = d.n;
    eqDetail.querySelector('.eqd-facts').innerHTML =
        '<div><dt>'+esc(T(equipUi,'headModel'))+'</dt><dd>'+esc(type)+'</dd></div>'
      + '<div><dt>'+esc(T(equipUi,'headOrigin'))+'</dt><dd>'+esc(origin)+'</dd></div>'
      + '<div><dt>'+esc(T(equipUi,'headSpec'))+'</dt><dd>'+esc(spec)+'</dd></div>'
      + '<div><dt>'+esc(T(equipUi,'headQty'))+'</dt><dd>×'+qty+'</dd></div>';
    eqDetail.querySelector('.eqd-desc').textContent = intro;
    eqDetail.classList.add('open');
    eqDetail.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    eqDetail.querySelector('.eqd-close').focus();
  }

  if(eqAcc){
    eqAcc.addEventListener('click', function(e){
      var head = e.target.closest && e.target.closest('.eq-head');
      if(head){ window.setTimeout(syncEqRails, 0); return; }   // 等统一委托切完 .open
      var card = e.target.closest && e.target.closest('.eq-card');
      if(card){
        var item = card.closest('.eq-item');
        if(item) openEqDetail(item.dataset.eq, +card.dataset.j);
      }
    });
    eqAcc.addEventListener('keydown', function(e){
      if(e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest && e.target.closest('.eq-card');
      if(!card) return;
      e.preventDefault();
      var item = card.closest('.eq-item');
      if(item) openEqDetail(item.dataset.eq, +card.dataset.j);
    });
  }
  eqDetail.querySelector('.eqd-close').addEventListener('click', closeEqDetail);
  eqDetail.querySelector('.eqd-mask').addEventListener('click', closeEqDetail);
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && eqDetail.classList.contains('open')) closeEqDetail(); });

  // 区块二：开发流程（8 语言）
  function renderMoldFlow(){
    var el = document.getElementById('moldFlow');
    if(!el) return;
    var lang = moldLang();
    el.innerHTML = MOLD.flow.map(function(s){
      var c = moldFlowCopy[s.n] || {};
      var lc = c[lang] || c.en || {};
      return '<div class="mflow-step m-reveal" id="mold-flow-'+esc(s.n)+'"><div class="mflow-num">'+esc(s.n)+'</div><h4>'+esc(lc.title || s.zh)+'</h4><div class="en">'+esc((c.en && c.en.title) || s.en || '')+'</div><p>'+esc(lc.desc || s.desc || '')+'</p></div>';
    }).join('');
  }

  // 区块四：品质管控 QC（8 语言）
  function renderMoldQc(){
    var el = document.getElementById('moldQc');
    if(!el) return;
    var lang = moldLang();
    el.innerHTML = MOLD.qc.map(function(q){
      var c = moldQcCopy[q.k] || {};
      var lc = c[lang] || c.en || {};
      var p2 = lc.desc2 ? '<p>'+esc(lc.desc2)+'</p>' : '';
      return '<div class="mqc m-reveal" id="mold-qc-'+esc(q.k)+'"><div class="mqc-k">'+esc(q.k)+'</div><h4>'+esc(lc.title || q.h)+'</h4><p>'+esc(lc.desc || q.p || '')+'</p>'+p2+'</div>';
    }).join('');
  }
  renderMoldFlow();
  renderMoldQc();
  document.addEventListener('hondvo:lang', function(){
    renderMoldFlow();
    renderMoldQc();
    if ((location.hash || '').replace(/^#/,'') === 'page-mold') revealMold();
  });

  // 轮播 Lightbox
  var mlb = document.getElementById('moldLb');
  var mlbImg = document.getElementById('moldLbImg');
  var mlbDots = document.getElementById('moldLbDots');
  var mlbCap = document.getElementById('moldLbCap');
  var mlbTimer = null, mlbPhotos = [], mlbIdx = 0, mlbTitle = '';
  // 照片条目（images/xxx.png）→ 渲染 <img>；文案条目（如「介入模具实拍 1」）→ 保持文本（占位语义）
  function mlbIsImg(p){ return /\.(png|jpe?g|webp|gif|svg)(\?|#|$)/i.test(String(p||'')); }
  function renderMLB(){
    mlbImg.innerHTML = mlbPhotos.map(function(p,i){
      var inner = mlbIsImg(p) ? '<img src="'+esc(p)+'" alt="'+esc(mlbTitle)+'">' : esc(p);
      return '<div class="mlb-slide'+(i===mlbIdx?' active':'')+'">'+inner+'</div>';
    }).join('');
    mlbDots.innerHTML = mlbPhotos.map(function(_,i){ return '<span class="mlb-dot'+(i===mlbIdx?' active':'')+'" data-idx="'+i+'"></span>'; }).join('');
    mlbCap.textContent = mlbTitle + (mlbIsImg(mlbPhotos[mlbIdx]) ? ' · ' + (mlbIdx+1) + ' / ' + mlbPhotos.length : ' · ' + mlbPhotos[mlbIdx]);
  }
  function nextMLB(){ mlbIdx = (mlbIdx+1)%mlbPhotos.length; renderMLB(); }
  function startMLB(){ if (mlbTimer) clearInterval(mlbTimer); if (mlbPhotos.length>1 && !prefersReduceMotion()) mlbTimer = setInterval(nextMLB, 5000); }
  function stopMLB(){ if (mlbTimer){ clearInterval(mlbTimer); mlbTimer = null; } }
  function openMoldCarousel(photos, startIdx, title){
    mlbPhotos = photos || []; mlbTitle = title || ''; mlbIdx = startIdx || 0; renderMLB();
    mlb.classList.add('show'); startMLB();
  }
  mlb.addEventListener('mouseenter', stopMLB);
  mlb.addEventListener('mouseleave', function(){ if (mlb.classList.contains('show')) startMLB(); });
  mlb.addEventListener('click', function(e){
    if (e.target === mlb || e.target.classList.contains('mlb-close')){ mlb.classList.remove('show'); stopMLB(); }
    var dot = e.target.closest('.mlb-dot');
    if (dot){ mlbIdx = +dot.dataset.idx; renderMLB(); startMLB(); }
  });

  // 滚动揭示（P1-12 统一实现；原来本段自建 IO + 独立的 .reveal-up IIFE）
  // 站点靠 CSS :target 切页：#page-mold 默认 display:none，IO 在隐藏期初始化，
  // 个别浏览器导航回该页时不补火，导致 .m-reveal 停在 opacity:0。故保留导航兜底强制揭示。
  var revs = document.querySelectorAll('#page-mold .m-reveal');
  function revealMold(){
    // 语言切换会整块重建 .mflow-step/.mqc，故此处动态重查，确保新节点也能被揭示
    document.querySelectorAll('#page-mold .m-reveal').forEach(function(el, i){ setTimeout(function(){ el.classList.add('in'); }, Math.min(i, 8) * 60); });
  }
  observeReveal('#page-mold .m-reveal', { ioOptions: { threshold: .12, rootMargin: '0px 0px -40px 0px' } });
  var moldHash0 = (location.hash || '').replace(/^#/, '') || '';
  if (revs.length) {
    // 兜底：本页成为 :target 时强制揭示（IO 未触发也不影响可见性）
    window.addEventListener('hashchange', function(){
      if ((location.hash || '').replace(/^#/,'') === 'page-mold') revealMold();
    });
    if (moldHash0 === 'page-mold') revealMold();
  }
})();

(function(){

  var nav = document.getElementById('nav');

  var links = nav.querySelectorAll('.links > li > a');

  var ticking = false;



  function getActivePage(){

    var h = window.location.hash || '#page-home';

    return document.querySelector(h);

  }



  function isHomePage(){

    var h = window.location.hash;

    return !h || h === '#page-home';

  }

  function onScroll(){

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(function(){

      var page = getActivePage();

      var y = page ? page.scrollTop : 0;



      if (isHomePage()) {

        nav.classList.toggle('scrolled', y > 60);

      } else {

        nav.classList.add('scrolled');

      }

      /* 2026-09-22 删除：原「向上滑动隐藏导航栏」滚动感知逻辑（nav.classList
         add/remove 'hidden'）。全站 CSS 中不存在任何 .hidden 规则消费，该逻辑
         不产生视觉变化，属历史遗留死代码；且用户要求首页导航栏常驻，故一并移除。
         原 lastScrollY 变量仅服务该逻辑，同步删除。 */



      ticking = false;

    });

  }

  function onHash(){

    var h = window.location.hash || '#page-home';

    nav.classList.remove('open');

    links.forEach(function(l){

      var on = l.getAttribute('href') === h;

      l.classList.toggle('active', on);

      if (on) { l.setAttribute('aria-current', 'page'); } else { l.removeAttribute('aria-current'); }

    });

    // Re-bind scroll listener to new active page

    var oldPage = document.querySelector('.page[data-scroll-bound]');

    if (oldPage) { oldPage.removeEventListener('scroll', onScroll); oldPage.removeAttribute('data-scroll-bound'); }

    var newPage = getActivePage();

    if (newPage) { newPage.addEventListener('scroll', onScroll, {passive:true}); newPage.setAttribute('data-scroll-bound','1'); newPage.scrollTop = 0; }

    onScroll();

    // Reset reveal animations for the new page

    if (typeof resetReveal === 'function') resetReveal();

  }



  // Init: bind to current page

  (function(){

    var p = getActivePage();

    if (p) { p.addEventListener('scroll', onScroll, {passive:true}); p.setAttribute('data-scroll-bound','1'); }

    onScroll();

  })();

  window.addEventListener('hashchange', onHash);

  if (!window.location.hash) window.location.hash = '#page-home';

  onHash();

})();



/* ═══════════ 统一折叠逻辑（P1-13）═══════════
   原来四套并行实现：
     · .cap-head  → capAcc 局部委托
     · .eq-head   → eqAcc 局部委托
     · .prod-head → 每个 Tab 的 root 局部委托
     · .acc-header + 内联 onclick="toggleAccordion(this)"（且互斥范围是全文档）
   现统一为一次 document 级委托，互斥范围收敛为「所在折叠组」：
     组 = head.closest('[data-acc-group]') || item.parentElement
     条目 = head.closest('[data-acc-item]') || head.parentElement
   这样即使某个容器暂未标注 data-acc-group，行为也与原来一致（向后兼容）。 */
document.addEventListener('click', function (e) {
  var head = e.target && e.target.closest && e.target.closest('[data-acc-head]');
  if (!head) return;
  var item = head.closest('[data-acc-item]') || head.parentElement;
  if (!item) return;
  var group = head.closest('[data-acc-group]') || item.parentElement;
  if (!group) return;
  var wasOpen = item.classList.contains('open');
  // 关掉同组内其它已展开条目。
  // 优先按显式标记 [data-acc-item]；若容器内条目尚未标注，则退化为「本组直接子元素中带 .open 的」。
  // ⚠️ 回退选择器**必须带 .acc-item 限定**（2026-10-05 修复，勿改回裸 `.open`）：
  //   FAQ 的 [data-acc-group] 挂在 .m7-faq-list 上，而它的直接子元素就是 6 个 .fq-group。
  //   原 `:scope > .open` 会在「组内还没有任何展开条目」时命中 `.fq-group.open`，
  //   于是「点某分组里的第一个问题」会把整个分组的 open 一并删掉 —— 表现为点一下问题整组塌陷，
  //   且下一次点击时组已经是关的，误以为「第 2 次点击才关闭整个区块」。
  var opens = group.querySelectorAll('[data-acc-item].open');
  if (!opens.length) { try { opens = group.querySelectorAll(':scope > .acc-item.open'); } catch (err) { opens = []; } }
  Array.prototype.forEach.call(opens, function (el) { el.classList.remove('open'); });
  if (!wasOpen) item.classList.add('open');
});



/* ═══════════ FAQ 分组折叠（2026-09-29 方案 P3）═══════════
   6 个分组头点击切换整组，**手风琴式互斥**：打开一组会关掉其余组（2026-09-29 Alex 要求）。
   折叠用 .open 类 + grid-template-rows 过渡（不用 display:none —— 幽灵序号走 CSS
   计数器，display:none 的元素不参与计数，会把 01–21 编号搞乱）。
   组内题数在这里统计后写入徽标，不在 HTML 里写死数字，内容增删会自动跟着变。
   组内问答仍由上面那个全文档唯一的 [data-acc-head] 委托处理，互斥范围不变（本就单开）。 */
(function () {
  var groups = document.querySelectorAll('.fq-group');
  if (!groups.length) return;

  var collapseAllBtn = document.querySelector('.fq-collapse-all');

  Array.prototype.forEach.call(groups, function (g) {
    var badge = g.querySelector('.fq-group-n');
    if (badge) badge.textContent = g.querySelectorAll('.acc-item').length;
  });

  function setGroup(g, on) {
    g.classList.toggle('open', on);
    var h = g.querySelector('.fq-group-head');
    if (h) h.setAttribute('aria-expanded', on ? 'true' : 'false');
  }

  /* 「全部收起」按钮只在有组展开时出现；全收起后自己隐藏，不留空占位 */
  function syncTools() {
    if (!collapseAllBtn) return;
    collapseAllBtn.hidden = !document.querySelector('.fq-group.open');
  }

  /* 互斥展开：先关掉其余组，再开目标组 */
  function openExclusive(target) {
    Array.prototype.forEach.call(groups, function (g) {
      if (g !== target) setGroup(g, false);
    });
    setGroup(target, true);
    syncTools();
  }

  document.addEventListener('click', function (e) {
    var head = e.target && e.target.closest && e.target.closest('.fq-group-head');
    if (!head) return;
    var g = head.closest('.fq-group');
    if (!g) return;
    if (g.classList.contains('open')) { setGroup(g, false); syncTools(); } // 点已展开的 → 收起，全收起也允许
    else { openExclusive(g); }
  });

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', function () {
      Array.prototype.forEach.call(groups, function (g) { setGroup(g, false); });
      syncTools();
    });
  }

  /* 供站内搜索跳转时程序化展开（同样走互斥）。用 .fq-instant 跳过过渡并强制一次布局，
     这样调用方紧接着读 offsetTop 拿到的是展开后的最终位置，滚动不会偏。 */
  window.HONDVO_openFaqGroup = function (el) {
    var g = el && el.closest && el.closest('.fq-group');
    if (!g || g.classList.contains('open')) return false;
    g.classList.add('fq-instant');
    openExclusive(g);
    void g.offsetHeight;
    requestAnimationFrame(function () { g.classList.remove('fq-instant'); });
    return true;
  };

  syncTools();
})();

/* ═══════════ 减少动效判定（P1-22）═══════════
   供轮播、指针跟随等「自动/持续动效」统一使用。
   注意：只影响自动播放类动效，用户主动触发的交互（点击切换）不受影响。 */
function prefersReduceMotion() {
  try {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) {
    return false;
  }
}

/* ═══════════ 统一滚动揭示（P1-12）═══════════
   原有三套并行实现，各自新建 IntersectionObserver、各自加不同类名：
     · .reveal     → 加 .revealed，rootMargin -120px（render.js 依赖 window.revealObs）
     · .m-reveal   → 加 .in，另带 :target 导航兜底
     · .reveal-up  → 加 .in，另带 page-mold 兜底
   现统一为本函数；观察参数由 opts 表达。同时加 revealed 与 in 两个类，
   以同时满足 `.reveal.revealed`、`.m-reveal.in`、`.reveal-up.in` 三套 CSS 规则
   （实测 CSS 中不存在裸 `.in` 规则，互不污染）。 */
function observeReveal(selector, opts) {
  opts = opts || {};
  var classes = opts.classes || ['revealed', 'in'];
  var els = Array.prototype.slice.call(document.querySelectorAll(selector))
    .filter(function (el) { return !el.classList.contains(classes[0]); });
  if (!els.length) return null;
  function show(el) { classes.forEach(function (c) { el.classList.add(c); }); }
  if (!('IntersectionObserver' in window)) { els.forEach(show); return null; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      show(e.target);
      io.unobserve(e.target);
    });
  }, opts.ioOptions || { rootMargin: '-120px' });
  els.forEach(function (el) { io.observe(el); });
  return io;
}

/* ═══════════ LIGHTBOX (single image) ═══════════ */

function openLightbox(src) {

  var img = document.querySelector('#lightbox img');

  var box = document.getElementById('lightbox');

  if (!img || !box) return;

  // 仅拦截脚本类协议：不破坏相对路径（images/xxx）与 data:image 占位图
  var probe = String(src == null ? '' : src).replace(/[\u0000-\u001F\u007F\s]/g, '').toLowerCase();

  if (/^(javascript|vbscript):/.test(probe) || /^data:text\/html/.test(probe)) return;

  img.src = src;

  box.classList.add('active');

  document.body.style.overflow = 'hidden';

}



/* data-lightbox 事件委托：取代内联 onclick="openLightbox('...')"。
   内联事件属性在后台可控内容下等同注入点，且 CSP 不友好；
   改属性后 CMS 重建的节点同样有效。 */

document.addEventListener('click', function (e) {

  var el = e.target && e.target.closest && e.target.closest('[data-lightbox]');

  if (!el) return;

  var src = el.getAttribute('data-lightbox');

  if (!src) return;

  e.preventDefault();

  openLightbox(src);

});


/* 页脚社交图标：带 data-qr 的（当前为 WeChat）点击弹出二维码灯箱，不再跳假的 #social- 锚点。
   图标本身只有 20–24px，放二维码会糊成一团，故保留可辨识的 WeChat 图标，点击后看大图。
   注：i18n.js 在捕获阶段已对 a[href^="#social-"] preventDefault，此处仍能收到冒泡事件。 */
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest && e.target.closest('a.si-link[data-qr]');
  if (!a) return;
  var src = a.getAttribute('data-qr');
  if (!src) return;
  e.preventDefault();
  openLightbox(src);
});



/* P1-21：灯箱关闭按钮改为原生 <button>，用委托绑定（原为内联 onclick + span[role=button]） */
document.addEventListener('click', function (e) {
  var c = e.target && e.target.closest && e.target.closest('#lightbox-close');
  if (c && typeof closeLightbox === 'function') closeLightbox();
});

function closeLightbox() {

  document.getElementById('lightbox').classList.remove('active');

  document.body.style.overflow = '';

}

document.addEventListener('keydown', function(e){

  var lb = document.getElementById('lightbox');

  if (!lb.classList.contains('active')) return;

  if (e.key === 'Escape') closeLightbox();

});



/* ═══════════ UPGRADE 1: COUNTER ANIMATION ═══════════ */

(function(){

  var counterObserver = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

      if (!entry.isIntersecting) return;

      var numEl = entry.target.querySelector('.num');

      if (!numEl || entry.target.dataset.counted) return;

      entry.target.dataset.counted = '1';

      var target = parseInt(numEl.textContent.replace(/[^0-9]/g, '')) || 0;

      /* ⚠️ 2026-12-03：数字后缀必须保留。
         原实现只用纯数字参与动画、结束时 `numEl.textContent = target`，
         把非数字部分直接丢掉 ⇒ 写成「100+」的统计格动画结束后会变成「100」，
         「20+」变「20」。笼统化口径正是靠这个「+」表达的，丢了就变成精确值。
         取「数字之后的一切」作后缀（"100+" → "+"，"120+" → "+"，纯数字 → ""）。 */
      var suffix = (function (s) {
        var m = String(s).match(/^[\s0-9.,]+/);
        return m ? String(s).slice(m[0].length) : '';
      })(numEl.textContent);

      var duration = 1800;

      var start = performance.now();

      entry.target.classList.add('counting');

      function step(ts){

        var elapsed = ts - start;

        var progress = Math.min(elapsed / duration, 1);

        var eased = 1 - Math.pow(1 - progress, 3);

        numEl.textContent = Math.floor(eased * target) + suffix;

        if (progress < 1) requestAnimationFrame(step);

        else { numEl.textContent = target + suffix; entry.target.classList.remove('counting'); }

      }

      requestAnimationFrame(step);

    });

  }, { threshold: 0.4 });

  document.querySelectorAll('.stat-item').forEach(function(el){ counterObserver.observe(el); });

  document.querySelectorAll('.as-item').forEach(function(el){ counterObserver.observe(el); });

})();



/* ═══════════ UPGRADE 4: MICRO-INTERACTIONS ═══════════ */



/* 4b: Card hover float — add class to prod cards & cert cards */

(function(){

  document.querySelectorAll('.prod-card, .img-cert-card, .iq-item').forEach(function(card){

    card.classList.add('hover-float');

  });

})();



/* 4c: Link underline slide-in — add to CTA link, nav links, footer links */

(function(){

  document.querySelectorAll('.link, .cta-link').forEach(function(el){ el.classList.add('link-slide'); });

})();



/* 4f: Hero title char-by-char fade-in

   ⚠️ 2026-10-05 修复：加载时把 h1 的 innerHTML 拆成 <span class="char"> 会**覆盖
   [data-lang-key] 节点原本的纯文本**。i18n 的 switchLang 虽按元素重新赋 textContent
   （能正确清掉这些 span），但**首次直接刷到非默认语言**时，i18n 读到的仍可能是
   HTML 里的英文占位（Every Life Deserves Precision），导致「刷新后敬畏生命消失、
   切换语言又出来」。
   修法：① 本函数改为可重入，语言切换后对新文案重跑；
        ② 已是拆分态（内含 .char）则先还原纯文本再拆，避免嵌套 span.char。 */
(function () {

  function splitChars() {

    var heroH1 = document.querySelector('.hero h1');

    if (!heroH1) return;

    // 已被拆过 → 先从 [data-lang-key] 还原为当前语言的纯文本，避免二次拆分产生嵌套
    if (heroH1.querySelector('.char')) {
      var lang = (function () {
        try { var s = sessionStorage.getItem('hondvo_lang'); if (s) return s; } catch (e) {}
        return document.documentElement.getAttribute('lang') || 'en';
      })();
      Array.prototype.forEach.call(heroH1.querySelectorAll('[data-lang-key]'), function (el) {
        var key = el.getAttribute('data-lang-key');
        var entry = (typeof I18N !== 'undefined' && I18N[key]) || null;
        var txt = (entry && (entry[lang] || entry.en)) || el.textContent;
        var fresh = document.createElement(el.tagName);
        fresh.setAttribute('data-lang-key', key);
        fresh.textContent = txt;
        el.replaceWith(fresh);
      });
    }

    var html = heroH1.innerHTML;

    var result = '';

    var inTag = false;

    /* 2026-12-04：每个字都是 inline-block 的 .char ⇒ 浏览器可以在任意两个字之间断行，
       390px 下 "Precision Manufacturing" 会被拆成 "Manufacturi / ng"。
       所以再包一层 .word（display:inline-block + nowrap），让断行只发生在词之间。 */
    var wordOpen = false;

    function closeWord() { if (wordOpen) { result += '</span>'; wordOpen = false; } }

    for (var i = 0, delay = 0; i < html.length; i++) {

      var c = html[i];

      if (c === '<') { closeWord(); inTag = true; result += c; continue; }

      if (c === '>') { inTag = false; result += c; continue; }

      if (inTag) { result += c; continue; }

      if (c === ' ') { closeWord(); result += ' '; continue; }

      if (c === '&') { closeWord(); result += c; continue; }

      if (!wordOpen) { result += '<span class="word">'; wordOpen = true; }

      result += '<span class="char" style="animation-delay:' + (delay * 0.025) + 's">' + c + '</span>';

      delay++;

    }

    closeWord();

    heroH1.innerHTML = result;

  }

  window.HONDVO_splitHeroChars = splitChars;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', splitChars);
  } else { splitChars(); }

})();



/* Hero Carousel */

(function(){

  var cur = 0;

  function getSlides() { return document.querySelectorAll('.hero-slide'); }

  function getDots() { return document.querySelectorAll('.hero-dot'); }

  /* 背景按帧加载（2026-11-05）：轮播第二帧绝对定位叠在第一帧上、始终在视口内，
     原来的 IntersectionObserver 会把它当"可见"直接下载 112KB，压在首屏关键路径上。
     现在只让 active 帧走 IO；其余帧在切换时、或首帧稳定 3s 后预加载。 */
  function loadBg(slide) {

    if (!slide) return;

    var bg = slide.getAttribute('data-bg');

    if (!bg) return;

    slide.removeAttribute('data-bg');

    var im = new Image();

    im.onload = function () { slide.style.backgroundImage = 'url(' + bg + ')'; };

    im.onerror = function () { slide.setAttribute('data-bg', bg); };

    im.src = bg;

  }

  window.__hondvoHeroBg = loadBg;

  function go(idx) {

    var slides = getSlides(), dots = getDots();

    if (!slides.length) return;

    var total = slides.length;

    if (slides[cur]) slides[cur].classList.remove('active');

    if (dots[cur]) dots[cur].classList.remove('active');

    cur = (idx + total) % total;

    if (slides[cur]) { loadBg(slides[cur]); slides[cur].classList.add('active'); }

    if (dots[cur]) dots[cur].classList.add('active');

  }

  document.addEventListener('click', function(e) {

    var dot = e.target && e.target.closest ? e.target.closest('.hero-dot') : null;

    if (dot) go(parseInt(dot.dataset.slide));

  });

  // 减少动效：不自动轮播（用户仍可点击指示点手动切换）
  // 首帧稳定 3s 后预加载下一帧：不压首屏，也不至于切过去时空白

  setTimeout(function () {

    var sl = getSlides();

    if (sl.length > 1) loadBg(sl[(cur + 1) % sl.length]);

  }, 3000);

  if (!prefersReduceMotion()) setInterval(function(){ go(cur + 1); }, 8000);

})();



/* ═══════════ HAMBURGER MENU ═══════════ */

/* #hamburger 绑定段已于 P1-15 删除：HTML 中只有 #hnav-burger，本段恒早退 */





/* ═══════════ LAZY LOADING (IntersectionObserver) ═══════════ */

(function(){

  var lazyImgs = document.querySelectorAll('img.lazy');

  var lazyHeroSlides = document.querySelectorAll('[data-bg]');

  

  if ('IntersectionObserver' in window) {

    var imgObserver = new IntersectionObserver(function(entries) {

      entries.forEach(function(entry) {

        if (!entry.isIntersecting) return;

        var img = entry.target;

        if (img.dataset.src) {

          img.src = img.dataset.src;

          img.addEventListener('load', function() { img.classList.add('loaded'); });

          if (img.complete) img.classList.add('loaded');

          img.removeAttribute('data-src');

        }

        imgObserver.unobserve(img);

      });

    }, { rootMargin: '200px 0px' });



    lazyImgs.forEach(function(img) { imgObserver.observe(img); });



    // Hero slides：只观察当前帧。其余帧由轮播逻辑在「切换时 / 首帧 3s 后」加载，
    // 避免绝对定位叠在首帧上、永远处于视口内 ⇒ IO 误判可见而提前下载第二帧（112KB）。
    var activeHero = document.querySelector('.hero-slide.active[data-bg]');

    if (activeHero) {

      var heroObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

          if (!entry.isIntersecting) return;

          if (window.__hondvoHeroBg) window.__hondvoHeroBg(entry.target);

          heroObserver.unobserve(entry.target);

        });

      }, { rootMargin: '400px 0px' });

      heroObserver.observe(activeHero);

    }

  } else {

    // Fallback: load all immediately

    lazyImgs.forEach(function(img) {

      if (img.dataset.src) { img.src = img.dataset.src; img.classList.add('loaded'); }

    });

    lazyHeroSlides.forEach(function(slide) {

      var bg = slide.getAttribute('data-bg');

      if (bg) { slide.style.backgroundImage = 'url(' + bg + ')'; slide.removeAttribute('data-bg'); }

    });

  }

})();



/* P1-30：SKELETON SCREEN 逻辑已移除（#skeleton 不再存在，见 HONDVO.html 注释） */



/* ═══════════ BACK TO TOP ═══════════ */

document.addEventListener('DOMContentLoaded', function(){

  var btn = document.getElementById('back-to-top');

  if (!btn) return;

  var ticking = false;

  window.addEventListener('scroll', function() {

    if (!ticking) {

      requestAnimationFrame(function() {

        if (window.scrollY > 500) { btn.classList.add('show'); }

        else { btn.classList.remove('show'); }

        ticking = false;

      });

      ticking = true;

    }

  }, { passive: true });

  btn.addEventListener('click', function() {

    window.scrollTo({ top: 0, behavior: 'smooth' });

  });

});



/* ═══════════ MOBILE CTA ═══════════ */

document.addEventListener('DOMContentLoaded', function(){

  var ctaBtn = document.getElementById('mobile-cta-btn');

  if (!ctaBtn) return;

  ctaBtn.addEventListener('click', function() {

    location.hash = '#page-contact';

  });

});



  // toggleAccordion 已于 P1-13 删除，改由统一的 [data-acc-head] 委托处理

  // Dropdown link click: navigate to target page then expand/scroll

  (function(){

    // Accordion: expand target after page switch

    document.querySelectorAll('.dropdown-menu a[data-acc]').forEach(function(link){

      link.addEventListener('click', function(e){

        e.preventDefault();

        var accId = this.getAttribute('data-acc');

        var pageHash = this.getAttribute('href');

        location.hash = pageHash;

        setTimeout(function(){

          var btn = document.getElementById(accId);

          if (btn) {

            document.querySelectorAll('.acc-item.open').forEach(function(acc){ acc.classList.remove('open'); });

            var item = btn.closest('.acc-item');

            if (item) item.classList.add('open');

            btn.scrollIntoView({behavior:'smooth', block:'center'});

          }

        }, 150);

      });

    });

    // General scroll-to: navigate then scroll (事件委托，兼容顶部下拉菜单与动态注入的 footer 链接)
    // 2026-09-29 升级：支持 data-scroll-tab（产品页跨 Tab 定位）+ 自动展开折叠祖先，
    // 否则跳到折叠条目/FAQ 分组时只会滚到一条收起的标题上，用户看不到内容。
    document.addEventListener('click', function(e){

      var link = e.target.closest('a[data-scroll-to]');

      if (!link) return;

      e.preventDefault();

      var targetId = link.getAttribute('data-scroll-to');
      var tabWant  = link.getAttribute('data-scroll-tab');
      var pageHash = link.getAttribute('href');

      if ((location.hash || '') !== pageHash) location.hash = pageHash;

      setTimeout(function(){

        // 跨 Tab：必须在 hash 落定后再切（applyProductHash 会按记忆重置 Tab）
        if (tabWant && typeof window.prodTabsSelect === 'function') window.prodTabsSelect(tabWant);

        var el = document.getElementById(targetId);
        var page = el && el.closest('.page');

        if (!el || !page) return;

        // 目标是折叠条目 → 先展开它（并收起同组其它项）
        var acc = el.closest('[data-acc-item]');
        if (acc && !acc.classList.contains('open')) {
          var grp = acc.closest('[data-acc-group]') || acc.parentElement;
          if (grp) Array.prototype.forEach.call(grp.querySelectorAll('[data-acc-item].open'), function(o){ o.classList.remove('open'); });
          acc.classList.add('open');
        }
        // 目标是 FAQ 分组 → 走分组折叠自己的互斥逻辑
        if (typeof window.HONDVO_openFaqGroup === 'function') window.HONDVO_openFaqGroup(el);

        requestAnimationFrame(function(){
          page.scrollTo({ top: Math.max(0, el.offsetTop - 80), behavior: 'smooth' });
        });

      }, 220);

    });

    // Mobile: tap top-level nav link to toggle dropdown (only one open at a time)

    document.querySelectorAll('.has-dropdown > a').forEach(function(trigger){

      trigger.addEventListener('click', function(e){

        if (window.innerWidth <= 860) {

          var dd = this.nextElementSibling;

          if (dd && dd.classList.contains('dropdown-menu')) {

            e.preventDefault();

            var isOpen = dd.classList.contains('open');

            // Close all other dropdowns first

            document.querySelectorAll('.dropdown-menu.open').forEach(function(d){ d.classList.remove('open'); });

            if (!isOpen) dd.classList.add('open');

          }

        }

      });

    });

    // Desktop: remove .open class when mouse leaves nav (clean up mobile leftovers)

    document.querySelector('.hnav').addEventListener('mouseleave', function(){

      if (window.innerWidth > 860) {

        document.querySelectorAll('.dropdown-menu.open').forEach(function(d){ d.classList.remove('open'); });

      }

    });

  })();



  /* ═══════════ NAV HOME STATE ═══════════
     2026-09-22 删除：原「首页导航栏透明」状态切换 IIFE（为 #nav 添加/移除
     .on-home 类）。因 main.css 中消费该类的透明规则已按用户要求移除，
     此类不再有任何 CSS 消费者，整段逻辑成为死代码，故一并删除。 */



  /* 语言切换 C 段已于 P1-15 删除：HTML 中不存在 #lang-switch / #lang-c-btn / #lang-grid，实际使用的是 .hnav-lang（见 bindLangPop）*/

  /* ═══════════ NAV SEARCH (全文搜索) ═══════════ */

  (function(){

    var box = document.getElementById('search-panel');

    var navSearch = document.getElementById('nav-search');

    var toggle = document.getElementById('search-toggle');

    var closeBtn = document.getElementById('search-close');

    var input = document.getElementById('search-input');

    var results = document.getElementById('search-results');

    var results = document.getElementById('search-results');

    if (!box || !toggle || !input || !results) return;




    var INDEX = [];

    var current = [];

    var activeIdx = -1;

    function clean(s){ return (s||'').replace(/\s+/g,' ').trim(); }

    function pageNameOf(id){

      var a = document.querySelector('.nav .links a[href="#'+id+'"]');

      return a ? a.textContent.trim() : id;

    }

    function buildIndex(){

      INDEX = [];

      var seen = new Set();

      document.querySelectorAll('.page').forEach(function(page){

        var pid = page.id;

        var pname = pageNameOf(pid);

        INDEX.push({ pageId: pid, pageName: pname, el: page, title: pname, text: clean(page.textContent).slice(0,260) });

        var blocks = page.querySelectorAll('[id], .acc-item, .prod-card, .cert-item, .value-card, .news-item, .ci-highlight, .sec-header');

        blocks.forEach(function(b){

          if (b === page || seen.has(b)) return;

          seen.add(b);

          if (b.closest('.footer') || b.closest('.site-footer')) return;

          var heading = b.querySelector('h1,h2,h3,h4');

          var title = heading ? clean(heading.textContent) : '';

          var txt = clean(b.textContent);

          if (!title) title = txt.slice(0,28) || pname;

          if (txt.length < 4) return;

          INDEX.push({ pageId: pid, pageName: pname, el: b, title: title, text: txt });

        });

      });

    }

    function escapeHtml(s){ return (s||'').replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

    function highlight(text, q){

      var esc = escapeHtml(text);

      if (!q) return esc;

      var re = new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');

      return esc.replace(re, '<mark>$1</mark>');

    }

    function render(q, target){
      target = target || results;

      q = (q||'').trim();

      if (!q){ target.className='search-results'; target.innerHTML=''; current=[]; activeIdx=-1; return; }

      var lower = q.toLowerCase();

      var hits = [];

      INDEX.forEach(function(it){

        if ((it.title+' '+it.text).toLowerCase().indexOf(lower) !== -1) hits.push(it);

      });

      current = hits.slice(0, 12);

      activeIdx = -1;

      if (!current.length){

        target.className='search-results has-empty';

        var lang = document.documentElement.getAttribute('lang') || 'en';

        var tmpl = (I18N.search_no_results && I18N.search_no_results[lang]) || 'No results found for "{{q}}"';

        target.innerHTML='<div class="search-empty">'+escapeHtml(tmpl.replace('{{q}}', q))+'</div>';

        return;

      }

      target.className='search-results has-results';

      target.innerHTML = current.map(function(it, i){

        var pos = it.text.toLowerCase().indexOf(lower);

        var start = Math.max(0, pos - 18);

        var snippet = (start>0?'…':'') + it.text.slice(start, start+90) + '…';

        return '<a class="search-result-item" data-i="'+i+'" href="#'+it.pageId+'">'

          + '<span class="sr-page">'+escapeHtml(it.pageName)+'</span>'

          + '<span class="sr-title">'+highlight(it.title, q)+'</span>'

          + '<span class="sr-snippet">'+highlight(snippet, q)+'</span></a>';

      }).join('');

    }

    function go(it){

      navSearch.classList.remove('open');
      closeSearch();

      location.hash = '#' + it.pageId;

      setTimeout(function(){

        var page = document.getElementById(it.pageId);

        if (!page) return;

        if (it.el && it.el !== page){

          var acc = it.el.closest && it.el.closest('.acc-item');

          if (acc && !acc.classList.contains('open')) {
        var grp = acc.closest('[data-acc-group]') || acc.parentElement;
        if (grp) grp.querySelectorAll('[data-acc-item].open').forEach(function(el){ el.classList.remove('open'); });
        acc.classList.add('open');
      }

          // P3：命中的条目可能在被折叠的分组里 → 先展开那一组再算滚动位置。
          // 顺序不能反：展开会改变上方高度，先滚后开必然滚偏。
          if (acc && typeof window.HONDVO_openFaqGroup === 'function') window.HONDVO_openFaqGroup(acc);

          page.scrollTo({ top: it.el.offsetTop - 80, behavior: 'smooth' });

        } else {

          page.scrollTo({ top: 0 });

        }

      }, 260);

    }

    function openSearch(){ box.classList.add('open'); setTimeout(function(){ input.focus(); }, 60); }

    function closeSearch(){

      box.classList.remove('open');

      results.className='search-results'; results.innerHTML='';

      input.value=''; current=[]; activeIdx=-1;

      if (document.activeElement === input) input.blur();

    }

    window.HNDVO_closeSearch = closeSearch;

    function updateActive(t){

      t = t || results;

      var items = t.querySelectorAll('.search-result-item');

      items.forEach(function(el, i){ el.classList.toggle('active', i === activeIdx); });

      if (items[activeIdx]) items[activeIdx].scrollIntoView({ block:'nearest' });

    }

    toggle.addEventListener('click', function(e){
      e.stopPropagation();
      var _hl = document.querySelector('.hnav-lang'); if (_hl) _hl.classList.remove('open');
      if (box.classList.contains('open')) closeSearch(); else openSearch();
      toggle.setAttribute('aria-expanded', box.classList.contains('open') ? 'true' : 'false');
    });

    /* 2026-12-04：独立页（traceability.html）没有全文索引，它的搜索药丸跳到
       index.html?search=1 —— 这里落地后自动把面板展开，用户点一下就能直接打字。
       ⚠️ 判定读 index.html <head> 里预先落盘的 window.__hondvoOpenSearch：
          i18n.js 的 switchLang 会把查询串 replaceState 成 `?lang=xx#hash`，
          到这里 location.search 里的 search=1 已经没了。 */
    try {
      if (window.__hondvoOpenSearch) {
        window.setTimeout(function(){
          if (!box.classList.contains('open')) {
            openSearch();
            toggle.setAttribute('aria-expanded', 'true');
          }
        }, 300);
      }
    } catch (e) {}

    if (closeBtn) closeBtn.addEventListener('click', function(e){ e.stopPropagation(); closeSearch(); });

    input.addEventListener('focus', buildIndex);

    input.addEventListener('input', function(){ render(this.value); });

    input.addEventListener('keydown', function(e){

      if (e.key === 'ArrowDown'){ e.preventDefault(); activeIdx = Math.min(activeIdx+1, current.length-1); updateActive(); }

      else if (e.key === 'ArrowUp'){ e.preventDefault(); activeIdx = Math.max(activeIdx-1, 0); updateActive(); }

      else if (e.key === 'Enter'){ if (activeIdx>=0 && current[activeIdx]) go(current[activeIdx]); else if (current[0]) go(current[0]); }

      else if (e.key === 'Escape'){ closeSearch(); }

    });

    results.addEventListener('click', function(e){

      var item = e.target.closest('.search-result-item');

      if (!item) return;

      e.preventDefault();

      var i = parseInt(item.getAttribute('data-i'), 10);

      if (current[i]) go(current[i]);

    });

    document.addEventListener('click', function(e){

      if (box.classList.contains('open') && !box.contains(e.target) && !(navSearch && navSearch.contains(e.target))) closeSearch();

    });

  })();

  // Scroll reveal（P1-12：改用统一的 observeReveal）
  var revealObs, resetReveal;

  (function(){

    revealObs = observeReveal('.reveal', { ioOptions: { rootMargin: '-120px' } });

    // render.js 的 revealItems() 通过 window.revealObs.observe() 接入。
    // 原实现只声明了局部 var（未挂到 window），该契约实际是断的；现显式导出。
    // 无 IntersectionObserver 时给空实现，避免调用方报错。
    if (!revealObs) revealObs = { observe: function(){}, unobserve: function(){} };
    window.revealObs = revealObs;

    resetReveal = function(){

      document.querySelectorAll('.reveal.revealed').forEach(function(el){ el.classList.remove('revealed'); el.classList.remove('in'); });

      document.querySelectorAll('.reveal').forEach(function(el){ revealObs.observe(el); });

    };
    window.resetReveal = resetReveal;

  })();





  /* ═══════════ FORM SUBMISSION ═══════════ */

  (function(){

    var form = document.getElementById('contact-form');

    if (!form) return;

    var btn = form.querySelector('.submit-btn');

    if (!btn) return;



    function currentLang(){ return sessionStorage.getItem('hondvo_lang') || 'en'; }



    var getInputs = function(){

      // 改为按 name 取值：表单已语义化为 <form id="contact-form">，各字段带唯一 name/id，
      // 不再依赖「第 N 个 input[type=text]」这种脆弱的下标定位（原 placeholder 错位即由此而来）。
      var el = form.elements;

      return {

        name: el['name'],

        company: el['company'],

        phone: el['phone'],

        email: el['email'],

        type: el['type'],

        desc: el['desc'],

        honeypot: el['honeypot']

      };

    };



    function validatePhone(p){
      /* 电话校验。历史演进（三次修订，别退回旧版）：
         v1 /^(\+\d{1,3}\s?)?\d{7,15}$/ —— 放过 1234567、abc 等明显假号
         v2 长度 + 首位非 0        —— 仍放过 1234567890 / 11111111111（客户实测反馈）
         v3（本版）分段规则 + 假号排除 + 国际前缀归一化：
           ⓪ 先剥国际前缀：+ / 00 / 011（否则 008613800138000 会被「首位 0」误判为固话）
           ① 全同数字（11111111111、0000000000）      → 拒
           ② 连续顺/逆序（1234567890、9876543210）    → 拒
           ③ 首位 0 → 国内固话区号形态（区号 3–4 位 + 主体 7–8 位），如 0769-12345678
           ④ 11 位：1[3-9] 开头 → 大陆手机号；2–9 开头 → 境外号（852…/1415… 等），均放行
           ⑤ 10 位：1 开头拒（残缺写法）；2–9 开头放行（去掉国家码后的境外本体，如 4155552671）
           ⑥ 12–17 位 → 含国家码的国际号码，要求第二位非 0
         设计取舍：宁可放过少量格式正确但并未分配的号，也不误杀真实客户号码
         —— 校验目的是「明显笔误/占位符」兜底，不做号码有效性核验。 */
      var raw = String(p).trim();
      if (!/^\+?[\d\s\-\(\)]{7,20}$/.test(raw)) return false;   // 只允许数字与常见分隔符
      var s = raw.replace(/[\s\-\(\)]/g, '');
      /* E.164：国际号码最长 15 位数字（含国家码）。留 1 位余量到 16，
         用来容纳被剥掉的 '+' 之外的分隔符写法。17 位一律必超长 → 拒。 */
      if (!/^\+?\d{7,16}$/.test(s)) return false;
      var body = s.charAt(0) === '+' ? s.slice(1) : s;

      /* ── 国际前缀归一化（2026-10-05 补）──────────────────────────
         008613800138000 / 00852… 这类写法首位是 0，若不先剥掉 00 前缀，
         会被下面的「首位 0 = 国内固话」分支误杀。
         规则：+ 已在上面剥掉；此处再剥 00 / 011（北美国际前缀）。 */
      if (body.indexOf('00') === 0) body = body.slice(2);
      else if (body.indexOf('011') === 0) body = body.slice(3);

      /* ── 明显假号排除（2026-10-05 补）────────────────────────────
         上一版只查「长度 + 首位非 0」，实测放过 1234567890 / 11111111111 /
         0000000000 / 1234567 这类明显不是号码的输入（客户实测反馈）。
         补两条低成本高收益的规律性检查：
           ① 全部数字相同（11111111111、0000…）→ 必是假号；
           ② 纯顺序递增/递减（1234567890、9876543210）→ 必是假号。 */
      if (/^(\d)\1+$/.test(body)) return false;                       // 全同数字
      var digits = body.replace(/\D/g, '');
      var asc = true, desc = true;
      for (var i = 1; i < digits.length; i++) {
        var d = digits.charCodeAt(i) - digits.charCodeAt(i - 1);
        if (d !== 1) asc = false;
        if (d !== -1) desc = false;
      }
      if ((asc || desc) && digits.length >= 7) return false;          // 连续顺/逆序

      // 以 0 开头 → 视为含区号的固话：区号 3–4 位 + 主体 7–8 位
      if (body.charAt(0) === '0') return /^0\d{2,3}\d{7,8}$/.test(body);

      /* 11 位有歧义（不带 '+' 时），两种可能都存在：
           · 1 3x–9x 开头且第二位非 0 → 中国大陆手机号，如 13800138000
           · 1 2x 开头（12x）           → 北美「1 + 区号」的写法，如 12125551234
           · 2–9 开头                   → 境外号（852…/278…），放行
           过去把「11 位一律要求 1[3-9]」会误杀 12125551234 这类美国号码，故按首位分段。 */
      if (body.length === 11) {
        if (/^1[3-9][1-9]\d{8}$/.test(body)) return true;   // 大陆手机号（第二位 3-9）
        if (/^12[1-9]\d{8}$/.test(body)) return true;        // 北美 1+区号
        if (/^1[2-9]\d{9}$/.test(body)) return true;         // 其余 1x（含 12x 宽松位）
        return /^[2-9]\d{10}$/.test(body);                   // 境外 11 位号
      }

      /* 10 位（无 '+' 无 '00' 前缀）—— 大陆不存在，但**境外号码去掉国家码后
         常为 10 位**（美国 +1 415 555 2671 → 本体 4155552671；澳大利亚 +61 4 1234 5678 → 412345678）。
         故：首位 1 → 多半是「1 + 国家码」的残缺写法，拒；首位 2–9 → 视为境外本体，放行。
         顺带把上一版「10 位一律拒」导致的 1234567890 顺子漏网一并挡住（顺子已在前面被规则②拦）。 */
      if (body.length === 10) return /^[2-9]\d{9}$/.test(body);

      // 12–17 位 —— 含国家码的国际号码（+86 / 0086 / 011 已在上游剥离），要求第二位非 0
      return body.length >= 12 && body.charAt(1) !== '0';
    }

    function validateEmail(e){
      // 补 email 格式校验：原实现只判空，且 form 带 novalidate，
      // type="email" 的原生校验被 e.preventDefault() 绕过 → 脏数据直达后端。
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e).trim());
    }



    function btnState(state){

      var t = function(k){ return (I18N[k]||{})[currentLang()]||''; };

      btn.style.transition = 'all 0.3s';

      btn.disabled = true;

      btn.style.opacity = '0.85';

      if (state==='loading'){ btn.style.background='var(--neutral-400)'; btn.style.color='var(--white)'; btn.textContent = t('ct_submitting'); }

      else if (state==='success'){

        btn.style.background='var(--success)'; btn.style.color='var(--white)'; btn.textContent = t('ct_success');

        setTimeout(function(){

          btn.disabled = false; btn.style.opacity='1'; btn.style.background=''; btn.style.color=''; btn.textContent = t('ct_submit');

        }, 3500);

      } else if (state==='error'){

        btn.disabled = false; btn.style.background='var(--error)'; btn.style.color='var(--white)'; btn.textContent = t('ct_failure');

        setTimeout(function(){

          btn.style.opacity='1'; btn.style.background=''; btn.style.color=''; btn.textContent = t('ct_submit');

        }, 4000);

      }

    }



    async function submit(){

      var f = getInputs();

      if (f.honeypot && f.honeypot.value) return;



      var name = (f.name||{}).value||''; var company = (f.company||{}).value||'';

      var phone = (f.phone||{}).value||''; var email = (f.email||{}).value||'';

      /* 分类值必须语言无关：取选中项的 data-lang-key 并映射为稳定值。
         原实现取 .text（本地化可见文本）→ 同一业务类型在 8 种语言下会落成
         8 个互不相同的字符串，聚合统计直接失效。 */
      var META = window.HONDVO_meta;
      var type = META ? META.inquiryType(f.type || {}) : 'unspecified';

      var desc = (f.desc||{}).value||'';



      company = company.trim(); phone = phone.trim(); desc = desc.trim(); name = name.trim();



      var t = function(k){ return (I18N[k]||{})[currentLang()]||''; };

      function fgLabel(input){ var fg = input && input.closest ? input.closest('.fg') : null; var lb = fg && fg.querySelector('label'); return lb ? lb.textContent.trim() : ''; }



      /* 询盘类型自 2026-10-06 起为必填：未选时该 option 的 value 为空字符串。
         不加此校验会导致客户跳过选填项，使分类统计出现大量 unspecified。 */
      var typeChosen = !!(f.type && f.type.value);

      if (!name || !phone || !email || !typeChosen){

        var missingLabels = [];

        if (!name) { window.markFg(f.name); missingLabels.push(fgLabel(f.name)); }

        if (!phone) { window.markFg(f.phone); missingLabels.push(fgLabel(f.phone)); }

        if (!email) { window.markFg(f.email); missingLabels.push(fgLabel(f.email)); }

        if (!typeChosen) { window.markFg(f.type); missingLabels.push(fgLabel(f.type)); }

        window.showToast(t('ct_val_required'), 'error', missingLabels); return;

      }

      /* 2026-10-05：站点面向海外客户，电话校验改用 libphonenumber（E.164 全球号段）。
         原 validatePhone 是按中国大陆 11 位手机号规则写的，对美/德/法/日客户会大量误杀，
         现改为「区号下拉 + 号码」组合后按各国真实号段规则判定。
         库未加载时 phone-intl 内部降级放行（degraded），绝不因校验器故障拦掉询盘。 */
      var phoneRes = (window.HONDVO_phone && typeof window.HONDVO_phone.validate === 'function')
        ? window.HONDVO_phone.validate()
        : { ok: true, code: 'DEGRADED', degraded: true };

      if (!phoneRes.ok){

        window.markFg(f.phone);

        window.showToast(t('ct_val_phone'), 'error', [fgLabel(f.phone)]); return;

      }

      // 规范化成 E.164 后回填输入框（保证提交给后端/邮件的是 +14155552671 这类国际格式）
      if (phoneRes.e164 && f.phone) f.phone.value = phoneRes.e164;

      if (!validateEmail(email)){

        window.markFg(f.email);

        window.showToast(t('ct_val_email') || 'Please enter a valid email address.', 'error', [fgLabel(f.email)]); return;

      }



      btnState('loading');

      var source = (location.hash || '').replace(/^#/, '') || 'page-contact';

      /* ═══════════════════════════════════════════════════════════════
         询盘提交 —— 自有后端（2026-11-05 切换；原 Web3Forms 已整体移除）
         端点：POST https://admin.hondvo.icu/api/inquiries
           · 蜜罐 / IP 限流 / 字段白名单 / 幂等由后端负责，前端不再持有任何 key
           · 成功 200 {ok:true}；校验失败 400；限流 429；服务端异常 5xx
         · 4xx = 用户可修正（提示错误、保留已填内容，不降级）
         · 0（网络/跨域）或 5xx = 后端不可用 → 降级 mailto，保证不失联
         ═══════════════════════════════════════════════════════════════ */

      /* ── 结构化分类与追踪字段（2026-10-05）────────────────────────────
         字段名与《HONDVO询盘表格字段设计》一一对应：提交什么、表格就存什么。
         form_type 标识表单归属；inquiry_type 为语言无关的询盘类型；
         其余为来源/环境追踪字段，供统计与归因使用。 */
      var payload = META ? META.envMeta() : {
        schema_version: 1,
        submission_id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 10),
        site_lang: 'en',
        source_page: 'index',
        source_anchor: source,
        submitted_at: new Date().toISOString()
      };
      payload.form_type = 'contact';
      payload.inquiry_type = type;
      payload.name = name;
      payload.company = company;
      payload.phone = phone;
      payload.phone_country = phoneRes.country || '';
      payload.email = email;
      payload.message = desc;

      // 收件主题/正文在此构造一次，供降级 mailto 使用
      var mailSubject = META ? META.subject('contact', type, company || name)
        : '[Inquiry] ' + (type || 'Website') + ' — ' + name;
      var mailBody = META ? META.bodyText(payload)
        : 'Name: ' + name + '\nCompany: ' + company + '\nPhone: ' + phone +
          '\nEmail: ' + email + '\nInquiry type: ' + type + '\nSource: ' + source + '\n\n' + desc + '\n';

      function fallbackMailto(subject, body){
        try {
          location.href = 'mailto:info@hondvotechnology.com'
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(body);
          btnState('success');
          window.showToast(t('mailto_hint'), 'success');
          resetForm();
        } catch (err) {
          btnState('error');
          window.showToast(t('ct_failure'), 'error');
        }
      }

      function resetForm(){
        f.name.value = ''; f.company.value = ''; f.phone.value = '';
        f.email.value = ''; f.type.selectedIndex = 0; f.desc.value = '';
        /* 需求类型已换皮为自定义下拉：程序改 selectedIndex 不会触发 change，
           需主动派发，否则重置后按钮仍显示上次选中的类型 */
        try { f.type.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
      }

      /* 保留原字段名：subject / replyto 供后续邮件通知使用，
         botcheck 是蜜罐（留空即通过）。后端白名单会忽略不认识的列。 */
      payload.subject = mailSubject;
      payload.botcheck = '';
      payload.replyto = email;

      if (!META || !META.pushToSheet) { fallbackMailto(mailSubject, mailBody); return; }

      var timer = setTimeout(function () {
        // 20s 未响应视为网络异常，走兜底
        btnState('error');
        window.showToast(t('ct_failure'), 'error');
      }, 20000);

      META.pushToSheet(payload).then(function (res) {
        clearTimeout(timer);
        if (res && res.ok) {
          btnState('success');
          window.showToast(t('ct_success'), 'success');
          resetForm();
          return;
        }
        // 4xx：后端明确拒收（邮箱格式 / 正文为空 / 限流）→ 提示，保留已填内容
        if (res && res.status >= 400 && res.status < 500) {
          btnState('error');
          window.showToast(t('ct_failure') + ' (HTTP ' + res.status + ')', 'error');
          return;
        }
        // 0（网络/跨域）/ 5xx：后端不可用 → 降级 mailto，保证不失联
        try {
          fallbackMailto(mailSubject, mailBody);
        } catch (e2) {
          btnState('error');
          window.showToast(t('ct_failure'), 'error');
        }
      });

      return;

      /* ── 旧 mailto 主体（保留在下方仅作兜底模板参考，实际不再直接执行）──
      var mailSubject = '[Inquiry] ' + (type || 'Website') + ' — ' + name;

      var mailBody = 'Name: ' + name + '\nCompany: ' + company + '\nPhone: ' + phone +
        '\nEmail: ' + email + '\nInquiry type: ' + type + '\nSource: ' + source +
        '\n\n' + desc + '\n';

      try {

        location.href = 'mailto:info@hondvotechnology.com'
          + '?subject=' + encodeURIComponent(mailSubject)
          + '&body=' + encodeURIComponent(mailBody);

        btnState('success');

        window.showToast(t('mailto_hint'), 'success');

        f.name.value = ''; f.company.value = ''; f.phone.value = '';

        f.email.value = ''; f.type.selectedIndex = 0; f.desc.value = '';

      } catch (err) {

        btnState('error');

        window.showToast(t('ct_failure'), 'error');

      }
      ── 旧实现结束 ── */

    }



    // 改为监听 submit（原生表单）：回车提交、无障碍 form landmark、原生校验均生效。
    // 按钮为 type="submit"，其 click 会自然触发表单 submit，无需再单独绑定 click。
    form.addEventListener('submit', function(e){ e.preventDefault(); submit(); });

  })();



  /* ═══════════ PURCHASE MODALS ═══════════ */

  (function(){

    // Open modal on card click

    document.querySelectorAll('.purchase-card').forEach(function(card){

      card.addEventListener('click', function(){

        var modalId = this.getAttribute('data-modal');

        var modal = document.getElementById(modalId);

        if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }

      });

    });



    // Close modal on overlay click

    document.querySelectorAll('.purchase-modal').forEach(function(modal){

      modal.addEventListener('click', function(e){

        if (e.target === this) closeModal(this.id);

      });

    });



    // Submit buttons - event delegation (modals rendered after script)

    var currentLang = function(){ return sessionStorage.getItem('hondvo_lang') || 'en'; };

    var t = function(k){ return (I18N[k]||{})[currentLang()]||''; };

    document.addEventListener('click', function(e){

      var btn = e.target.closest('.purchase-modal .modal-submit');

      if (!btn) return;

      e.preventDefault();



      var modal = btn.closest('.purchase-modal');

      var inputs = modal.querySelectorAll('input, select, textarea');

      var META = window.HONDVO_meta;

      var fields = {};

      var radioGroups = {};



      inputs.forEach(function(el){

        if (el.type === 'radio') {

          // radio 组以 name 为键（稳定，不随语言变），合并时再映射为表格列名
          if (!radioGroups[el.name]) radioGroups[el.name] = '';

          if (el.checked) radioGroups[el.name] = el.value;

        } else if (el.tagName === 'SELECT') {

          // 下拉：优先 data-field，其次 label 的 data-lang-key（二者均语言无关）
          var selKey = el.getAttribute('data-field');

          if (!selKey) {

            var selLab = el.parentElement.querySelector('label');

            selKey = selLab ? selLab.getAttribute('data-lang-key') : '';

          }

          if (selKey) fields[selKey] = el.value;

        } else if (el.tagName === 'TEXTAREA') {

          // 需求描述统一归入 message 列
          fields.message = el.value.trim();

        } else if (el.type !== 'radio' && el.type !== 'submit' && el.type !== 'button') {

          /* 业务字段以 data-field 为键（mold_type / steel_grade / cavity_count …）。
             name / company / phone / email 无 data-field，已由上方独立取出，
             不进 fields，避免与联系人列重复。
             ⚠️ 此前用 label 的本地化文本作键 → 列名随语言分裂，已于 2026-10-05 修正。 */
          var fKey = el.getAttribute('data-field');

          if (fKey) fields[fKey] = el.value.trim();

        }

      });



      // Merge radio groups（oem-drawing → drawing_status，与表格列名对齐）

      for (var rk in radioGroups) {

        if (radioGroups[rk]) fields[(META && META.RADIO_MAP[rk]) || rk] = radioGroups[rk];

      }



      // Validate all form fields required (textarea/需求描述 is optional)

      var hasEmpty = false;

      var missingLabels = [];

      inputs.forEach(function(el){

        if (el.type === 'radio' || el.type === 'submit' || el.type === 'button') return;

        if (el.tagName === 'SELECT') return;

        if (el.tagName === 'TEXTAREA') return;

        if (el.value.trim() === '') {

          hasEmpty = true;

          var fg = el.closest('.fg');

          if (fg) {

            fg.classList.add('invalid');

            var lb = fg.querySelector('label');

            if (lb) missingLabels.push(lb.textContent.trim());

          }

        }

      });

      // Check radio groups

      for (var rk in radioGroups) {

        if (!radioGroups[rk]) hasEmpty = true;

      }

      if (hasEmpty) {

        window.showToast(t('pc_val_required') || 'Please fill in all required fields.', 'error', missingLabels);

        return;

      }



      /* 电话校验（2026-10-06）：弹窗改用「区号下拉 + 号码」组合，与联系表单共用同一套
         libphonenumber 规则。校验失败即拦截；库未加载时降级放行，
         绝不因校验器故障拦掉询盘。 */
      var modalPhoneEl = modal.querySelector('input[type="tel"]');

      var phoneRes = (window.HONDVO_phone && typeof window.HONDVO_phone.validate === 'function')
        ? window.HONDVO_phone.validate(undefined, modal)
        : { ok: true, code: 'DEGRADED', degraded: true };

      if (!phoneRes.ok) {

        if (modalPhoneEl && modalPhoneEl.closest) window.markFg(modalPhoneEl);

        window.showToast(t('ct_val_phone') || 'Please enter a valid phone number.', 'error');

        return;

      }

      // 规范化成 E.164 后回填（保证提交与入库统一为 +14155552671 这类国际格式）
      if (phoneRes.e164 && modalPhoneEl) modalPhoneEl.value = phoneRes.e164;



      var emailInput = modal.querySelector('input[type="email"]');

      var email = (emailInput && emailInput.value.trim()) || '';

      var nameInput = modal.querySelector('input[type="text"]');

      var name = (nameInput && nameInput.value.trim()) || '';



      // Build message

      var title = modal.querySelector('.modal-title').textContent;

      var msgParts = [];

      for (var k in fields) { if (fields[k]) msgParts.push(k + ': ' + fields[k]); }



      var textInputs = modal.querySelectorAll('input[type="text"]');

      var company = (textInputs[1] && textInputs[1].value.trim()) || '';

      var phoneInput = modal.querySelector('input[type="tel"]');

      var phone = (phoneInput && phoneInput.value.trim()) || '';



      btn.textContent = t('pc_submitting') || 'Submitting...'; btn.disabled = true;

      /* 产品询盘弹窗 —— 走自有后端（2026-11-05 起；原 Web3Forms 已移除）。
         与联系表单共用同一端点与同一套降级规则：
         4xx 提示可修正，0/5xx 降级 mailto。 */
      var source = (location.hash || '').replace(/^#/, '') || 'page-products';

      /* ── 结构化分类与追踪字段（2026-10-05）────────────────────────────
         product_line 由弹窗标题的 data-lang-key 解析（语言无关）；
         D 组业务明细字段以 data-field 为键，直接铺入 payload。 */
      var productLine = META ? META.productLine(modal) : 'unknown';

      var payload = META ? META.envMeta() : {
        schema_version: 1,
        submission_id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 10),
        site_lang: 'en',
        source_page: 'index',
        source_anchor: source,
        submitted_at: new Date().toISOString()
      };
      payload.form_type = 'product_modal';
      payload.product_line = productLine;
      payload.name = name;
      payload.company = company;
      payload.phone = phone;
      /* 电话国别元数据（2026-10-06）：弹窗加上区号下拉后可采集。
         注：phone_type（手机/固话）已移除——libphonenumber 最小构建下该值恒为空。 */
      payload.phone_country = phoneRes.country || '';
      payload.email = email;
      for (var mk in fields) {
        if (Object.prototype.hasOwnProperty.call(fields, mk) && fields[mk]) payload[mk] = fields[mk];
      }

      var mailSubject = META ? META.subject('product_modal', productLine, company || name)
        : '[Inquiry] ' + title + ' — ' + name;
      var mailBody = META ? META.bodyText(payload)
        : 'Name: ' + name + '\nCompany: ' + company + '\nPhone: ' + phone +
          '\nEmail: ' + email + '\nProduct: ' + title + '\nSource: ' + source +
          '\n\n' + msgParts.join('\n') + '\n';

      function modalDone(){
        btn.textContent = '✓';
        btn.style.background = 'var(--success)';
        window.showToast(t('mailto_hint'), 'success');
        setTimeout(function(){ closeModal(modal.id); resetModalBtn(btn); }, 2500);
      }
      function modalFail(msg){
        btn.disabled = false;
        btn.textContent = t('pc_failed') || 'Failed';
        btn.style.background = 'var(--error)';
        window.showToast((t('ct_failure') || 'Failed') + (msg ? ' (' + msg + ')' : ''), 'error');
        setTimeout(function(){ resetModalBtn(btn); }, 3000);
      }
      function modalMailto(){
        try {
          location.href = 'mailto:info@hondvotechnology.com'
            + '?subject=' + encodeURIComponent(mailSubject)
            + '&body=' + encodeURIComponent(mailBody);
          modalDone();
        } catch (err) { modalFail(); }
      }

      payload.subject = mailSubject;
      payload.botcheck = '';
      payload.replyto = email;

      if (!META || !META.pushToSheet) { modalMailto(); return; }

      var modalTimer = setTimeout(function () { modalFail(); }, 20000);

      META.pushToSheet(payload).then(function (res) {
        clearTimeout(modalTimer);
        if (res && res.ok) { modalDone(); return; }
        // 4xx：后端明确拒收 → 提示可修正，不降级
        if (res && res.status >= 400 && res.status < 500) {
          modalFail('HTTP ' + res.status);
          return;
        }
        // 0 / 5xx：后端不可用 → 降级 mailto
        modalMailto();
      });

      return;

      /* ── 旧 mailto 实现（保留作行为参考，不再执行）──
      try {

        location.href = 'mailto:info@hondvotechnology.com'
          + '?subject=' + encodeURIComponent(mailSubject)
          + '&body=' + encodeURIComponent(mailBody);

        btn.textContent = '✓';

        btn.style.background = 'var(--success)';

        window.showToast(t('mailto_hint'), 'success');

        setTimeout(function(){ closeModal(modal.id); resetModalBtn(btn); }, 2500);

      ── 旧实现结束 ── */

    });



    function resetModalBtn(btn){

      btn.textContent = (I18N['ct_submit']||{})[currentLang()]||(I18N['ct_submit']||{})['en']||'Submit';

      btn.disabled = false;

      btn.style.background = ''; btn.style.color = '';

    }

  })();



  // Global close function

  function closeModal(id){

    var modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.remove('active');

    document.body.style.overflow = '';

    // Clear all form fields

    modal.querySelectorAll('input[type="text"], input[type="tel"], input[type="email"], textarea').forEach(function(el){ el.value = ''; });

    // Reset radio groups to first option checked

    modal.querySelectorAll('.radio-group').forEach(function(group){

      var radios = group.querySelectorAll('input[type="radio"]');

      if (radios.length > 0) {

        radios.forEach(function(r, i){ r.checked = (i === 0); });

      }

    });

  }



  // ESC to close

  document.addEventListener('keydown', function(e){

    if (e.key === 'Escape') {

      document.querySelectorAll('.purchase-modal.active').forEach(function(m){ closeModal(m.id); });

    }

  });



  /* ═══════════ UPGRADE+ 交互增强 ═══════════ */

  // 全局 Toast 通知（支持详情展开 / 点击 / 下滑展开）

  function escapeHtml(s){

    return String(s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });

  }

  function hideToast(){ var el = document.getElementById('toast'); if (el) { el.classList.remove('show'); el.classList.remove('expanded'); } }

  window.showToast = function(msg, type, details){

    var el = document.getElementById('toast');

    if (!el || !msg) return;

    details = Array.isArray(details) ? details.filter(Boolean) : [];

    var hasDetails = details.length > 0;

    var chevron = hasDetails ? '<span class="toast-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></span>' : '';

    var detailsHtml = hasDetails ? '<div class="toast-details">' + details.map(function(d){ return '<div class="toast-detail-item">' + escapeHtml(d) + '</div>'; }).join('') + '</div>' : '';

    el.innerHTML = '<div class="toast-main"><span class="toast-msg">' + escapeHtml(msg) + '</span>' + chevron + '</div>' + detailsHtml;

    el.className = 'show' + (type ? ' toast-' + type : '');

    if (window.__toastTimer) clearTimeout(window.__toastTimer);

    window.__toastTimer = setTimeout(hideToast, hasDetails ? 5000 : 2800);

  };



  // Toast 展开交互：点击 / 下滑

  (function(){

    var el = document.getElementById('toast');

    if (!el) return;

    var startY = 0, startX = 0;

    el.addEventListener('click', function(e){

      if (!el.querySelector('.toast-details')) return;

      var expanded = el.classList.toggle('expanded');

      if (window.__toastTimer) clearTimeout(window.__toastTimer);

      window.__toastTimer = setTimeout(hideToast, expanded ? 7000 : 2800);

    });

    el.addEventListener('touchstart', function(e){ startY = e.touches[0].clientY; startX = e.touches[0].clientX; }, {passive:true});

    el.addEventListener('touchmove', function(e){

      var dy = e.touches[0].clientY - startY;

      var dx = Math.abs(e.touches[0].clientX - startX);

      if (dy > 28 && dx < 40 && !el.classList.contains('expanded') && el.querySelector('.toast-details')) {

        el.classList.add('expanded');

        if (window.__toastTimer) clearTimeout(window.__toastTimer);

        window.__toastTimer = setTimeout(hideToast, 7000);

      }

    }, {passive:true});

  })();



  // 表单字段错误态标记

  window.markFg = function(input){

    var fg = input && input.closest ? input.closest('.fg') : null;

    if (fg) fg.classList.add('invalid');

  };

  document.addEventListener('input', function(e){

    var fg = e.target.closest && e.target.closest('.fg');

    if (fg) fg.classList.remove('invalid');

  }, { passive: true });



  // 顶部滚动进度条（绑定活动页面内部滚动）

  (function(){

    var bar = document.getElementById('scroll-progress');

    function activePage(){

      var h = window.location.hash || '#page-home';

      return document.querySelector(h) || document.querySelector('#page-home');

    }

    function update(page){

      if (!bar || !page) return;

      var max = page.scrollHeight - page.clientHeight;

      var pct = max > 0 ? (page.scrollTop / max) * 100 : 0;

      bar.style.width = Math.max(0, Math.min(100, pct)) + '%';

    }

    function onScroll(){ update(activePage()); }

    function bind(){

      document.querySelectorAll('.page[data-progress-bound]').forEach(function(p){

        p.removeEventListener('scroll', onScroll); p.removeAttribute('data-progress-bound');

      });

      var p = activePage();

      if (p){ p.addEventListener('scroll', onScroll, {passive:true}); p.setAttribute('data-progress-bound','1'); }

      update(p);

    }

    window.addEventListener('hashchange', bind);

    window.addEventListener('resize', onScroll, { passive: true });

    bind();

  })();



  // 全局 Ripple 波纹

  document.addEventListener('click', function(e){

    var el = e.target.closest && e.target.closest('.btn, .nav-cta, .submit-btn, .pc-btn, .modal-submit');

    if (!el) return;

    var rect = el.getBoundingClientRect();

    var size = Math.max(rect.width, rect.height);

    var r = document.createElement('span');

    r.className = 'ripple-wave';

    r.style.width = r.style.height = size + 'px';

    r.style.left = (e.clientX - rect.left - size/2) + 'px';

    r.style.top = (e.clientY - rect.top - size/2) + 'px';

    el.appendChild(r);

    setTimeout(function(){ if (r.parentNode) r.parentNode.removeChild(r); }, 650);

  }, { passive: true });



  // 3D Tilt（仅桌面端指针设备）

  // 注意：不能整段删除。home-dyn.js 的 tilt 只覆盖 `#page-home .prod-card / .sector-card`
  // 并走 CSS 变量（--rx/--ry/--mx/--my，由 home-dyn.css 消费）；
  // 而本段的覆盖范围更大（.purchase-card、.img-cert-card、以及非首页的 .prod-card），
  // 这些元素若一并删除将失去倾斜效果。
  // 冲突点仅在于「首页卡片被两套实现同时处理」：本段写 el.style.transform（行内，优先级最高），
  // 会永久覆盖 home-dyn.css 的 transform，且两个 mousemove 同时触发。
  // 故此处仅排除首页卡片，冲突消除且其余效果保留。

  if (!('ontouchstart' in window) && window.matchMedia && !window.matchMedia('(pointer: coarse)').matches && !prefersReduceMotion()) {

    document.querySelectorAll('.purchase-card, .prod-card, .img-cert-card').forEach(function(el){

      if (el.closest('#page-home')) return; // 首页卡片交由 home-dyn.js + home-dyn.css 实现

      if (el.classList.contains('tilt')) return;

      el.classList.add('tilt');

      el.addEventListener('mousemove', function(e){

        var r = el.getBoundingClientRect();

        var px = (e.clientX - r.left) / r.width - 0.5;

        var py = (e.clientY - r.top) / r.height - 0.5;

        el.style.transform = 'perspective(900px) rotateY(' + (px*6).toFixed(2) + 'deg) rotateX(' + (-py*6).toFixed(2) + 'deg) translateY(-4px)';

      });

      el.addEventListener('mouseleave', function(){ el.style.transform = ''; });

    });

  }



  // Hero 向下滑动提示：点击平滑滚动到 stats-bar（适配固定页面内部滚动）

  document.addEventListener('click', function(e){

    var hint = e.target.closest && e.target.closest('.hero-scroll-hint');

    if (!hint) return;

    var page = document.querySelector('.page:target') || document.getElementById('page-home') || document.querySelector('.page');

    var target = document.querySelector('.stats-bar');

    if (!page || !target) return;

    e.preventDefault();

    var offset = Math.max(0, target.offsetTop - 20);

    page.scrollTo({ top: offset, behavior: 'smooth' });

  });


(function () {

  // 2026-09-29：后台通道已移除。原「基址解析 + POST /api/collect/* 行为埋点 + visitorId 采集」
  // 一并删除；本块现只保留 Cookie 同意横幅（保留原有可见 UI），状态仍记录在 localStorage。
  var CONSENT_KEY = 'hondvo_cookie_consent';



  function getConsent() {

    try {

      var v = localStorage.getItem(CONSENT_KEY);

      // 兼容旧版本遗留的脏值：曾把 null 序列化为字符串写入，需清除后重弹
      if (v === 'null' || v === 'undefined') { localStorage.removeItem(CONSENT_KEY); return null; }

      return v;

    } catch (e) { return null; }

  }

  // setConsent(null) 原实现是 localStorage.setItem(key, null)，
  // 实际写入字符串 "null"，与 'accepted'/'rejected' 均不匹配 → 每次刷新都重新弹窗。
  // 传 null/undefined 时应移除该键（回到「未表态」状态）。
  function setConsent(v) {

    try {

      if (v == null) localStorage.removeItem(CONSENT_KEY);

      else localStorage.setItem(CONSENT_KEY, v);

    } catch (e) {}

  }

  function curLang() {

    return document.documentElement.getAttribute('lang')

      || (function () { try { return sessionStorage.getItem('hondvo_lang'); } catch (e) { return null; } })()

      || 'en';

  }

  function curPage() { var h = location.hash || ''; return h.replace(/^#/, '') || 'page-home'; }

  // 原 send(path, payload) → POST /api/collect/{path}（sendBeacon / fetch keepalive）已随后台通道删除。



  // ---- 样式（居中模态弹窗 + 浮标） ----

  if (!document.getElementById('hondvo-consent-style')) {

    var st = document.createElement('style'); st.id = 'hondvo-consent-style';

    st.textContent = '#hondvo-consent-mask{position:fixed;left:0;right:0;bottom:0;z-index:100000;background:transparent;pointer-events:none;font-family:inherit;}'

      + '#hondvo-consent{pointer-events:auto;background:#111418;color:#fff;border-top:1px solid rgba(255,255,255,.14);box-shadow:0 -10px 34px rgba(0,0,0,.28);}'

      + '#hondvo-consent .hc-inner{max-width:1320px;margin:0 auto;padding:18px 32px;display:flex;align-items:center;gap:32px;}'

      + '#hondvo-consent .hc-copy{flex:1 1 auto;min-width:0;}'

      + '#hondvo-consent .hc-title{font-size:14px;font-weight:700;margin:0 0 6px;color:#fff;letter-spacing:.2px;}'

      + '#hondvo-consent .hc-text{font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.74);margin:0;max-width:880px;}'

      + '#hondvo-consent .hc-actions{display:flex;gap:10px;flex:0 0 auto;}'

      + '#hondvo-consent .hc-btn{border:none;cursor:pointer;padding:10px 20px;border-radius:4px;font-size:13px;font-weight:600;white-space:normal;line-height:1.3;min-width:0;text-align:center;transition:background .18s,border-color .18s;}'

      + '#hondvo-consent .hc-accept{background:var(--brand-strong);color:#fff;}'

      + '#hondvo-consent .hc-accept:hover{background:#8A3F0D;}'

      + '#hondvo-consent .hc-reject{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.38);}'

      + '#hondvo-consent .hc-reject:hover{border-color:#fff;}'

      + '@media (max-width:860px){#hondvo-consent .hc-inner{flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px;}'

      + '#hondvo-consent .hc-title{font-size:13px;margin-bottom:4px;}'

      + '#hondvo-consent .hc-text{font-size:11.5px;line-height:1.55;}'

      + '#hondvo-consent .hc-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}'

      + '#hondvo-consent .hc-btn{padding:10px 8px;font-size:12.5px;min-height:44px;}}'

      + '#hondvo-manage{position:fixed;right:14px;bottom:14px;z-index:100000;border:none;cursor:pointer;background:var(--accent);color:var(--white);font-size:12px;padding:7px 13px;border-radius:20px;box-shadow:0 4px 14px var(--black-25);}'
      // P1-25：移动端 #mobile-cta 占满底部（约 68px 高），原 bottom:14px 会与其重叠。
      // 移到左侧并抬高到 84px：既避开底部 CTA，也避开右侧的 #back-to-top（bottom:80px; right:20px）。
      + '@media (max-width:768px){#hondvo-manage{left:14px;right:auto;bottom:84px;}}';

    document.head.appendChild(st);

  }



  function applyBannerLang() {

    var lang = curLang();

    document.querySelectorAll('#hondvo-consent [data-lang-key], #hondvo-manage [data-lang-key]').forEach(function(el) {

      var key = el.getAttribute('data-lang-key');

      var entry = (typeof I18N !== 'undefined') && I18N[key];

      if (entry && entry[lang]) {
        // 同 switchLang：I18N 可能被后台 bridge 覆盖，禁止原样 innerHTML
        var raw = String(entry[lang]);
        if (/<\/?[a-z][\s\S]*>/i.test(raw)) {
          if (window.HONDVO_sanitizeHTML) el.innerHTML = window.HONDVO_sanitizeHTML(raw);
          else el.textContent = raw;
        } else {
          el.textContent = raw;
        }
      }

    });

  }

  function showBanner() {

    if (document.getElementById('hondvo-consent-mask')) { document.getElementById('hondvo-consent-mask').style.display = 'block'; applyBannerLang(); var mg0 = document.getElementById('hondvo-manage'); if (mg0) mg0.style.display = 'none'; return; }

    var mask = document.createElement('div'); mask.id = 'hondvo-consent-mask';

    mask.innerHTML = '<div id="hondvo-consent"><div class="hc-inner">'

      + '<div class="hc-copy">'

      + '<p class="hc-title" data-lang-key="cookie_title">Cookie 与数据收集同意</p>'

      + '<p class="hc-text" data-lang-key="cookie_body">我们使用 Cookie 与匿名统计技术，了解您浏览的页面、停留时长与搜索偏好，以改进网站与服务质量。您可点击「仅必要」拒绝行为追踪，拒绝后不会收集任何浏览行为数据（您主动提交的询盘除外）。</p>'

      + '</div>'

      + '<div class="hc-actions">'

      + '<button class="hc-btn hc-reject" id="hc-reject" data-lang-key="cookie_reject">仅必要</button>'

      + '<button class="hc-btn hc-accept" id="hc-accept" data-lang-key="cookie_accept">接受并继续</button>'

      + '</div>'

      + '</div></div>';

    document.body.appendChild(mask);

    var mg1 = document.getElementById('hondvo-manage'); if (mg1) mg1.style.display = 'none';

    applyBannerLang();

  }

  function hideBanner() { var m = document.getElementById('hondvo-consent-mask'); if (m) m.style.display = 'none'; var mg = document.getElementById('hondvo-manage'); if (mg) mg.style.display = ''; }

  function buildManage() {

    if (document.getElementById('hondvo-manage')) return;

    var m = document.createElement('button'); m.id = 'hondvo-manage';

    m.innerHTML = '🍪 <span data-lang-key="cookie_manage">Cookie 设置</span>';

    m.onclick = function () { setConsent(null); showBanner(); bindBanner(); };

    document.body.appendChild(m);

    applyBannerLang();

  }

  function bindBanner() {

    var accept = document.getElementById('hc-accept');

    var reject = document.getElementById('hc-reject');

    if (accept) accept.onclick = function () { setConsent('accepted'); hideBanner(); if (window.HONDVO_loadClarity) window.HONDVO_loadClarity(); };

    if (reject) reject.onclick = function () { setConsent('rejected'); hideBanner(); };

  }



  // 2026-09-29：原行为追踪（initTracker：pageview / search 上报）与留言埋点出口
  // window.__hondvoTrack（message 上报）已随后台通道整体删除。



  function boot() {

    try {

      buildManage();

      var c = getConsent();

      if (c === 'accepted') { if (window.HONDVO_loadClarity) window.HONDVO_loadClarity(); return; }

      if (c === 'rejected') { return; }

      showBanner(); bindBanner();

    } catch (e) {

      try { showBanner(); bindBanner(); } catch (e2) {}

    }

  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);

  else boot();

  window.addEventListener('load', function () {

    if (!document.getElementById('hondvo-consent-mask') && !document.getElementById('hondvo-manage')) boot();

  });

})();
(function(){
  // .reveal-up 滚动揭示（P1-12：改用统一的 observeReveal，不再自建 IO）
  var els = document.querySelectorAll('.reveal-up');
  if(!els.length) return;
  function show(el,i){ setTimeout(function(){ el.classList.add('in','revealed'); }, Math.min(i,10)*50); }
  observeReveal('.reveal-up', { ioOptions: { threshold:.12, rootMargin:'0px 0px -40px 0px' } });
  window.addEventListener('hashchange', function(){
    if((location.hash||'').replace(/^#/,'') === 'page-mold'){ els.forEach(function(el,i){ show(el,i); }); }
  });
  if((location.hash||'').replace(/^#/,'') === 'page-mold'){ els.forEach(function(el,i){ show(el,i); }); }
})();

/* ============ 8 语言字典（不混排，整树切换） ============ */
/* HNAV_I18N 已于 P1-11 合并进 i18n.js 的 I18N（键名前缀 hnav_） */

const HNAV_LANGS = [["zh","中文"],["en","English"],["ja","日本語"],["ko","한국어"],["de","Deutsch"],["fr","Français"],["es","Español"],["ru","Русский"]];
/* HNAV_CUR 已删除：语言状态的唯一事实来源为 i18n.js 的 switchLang */
/* ===== 防御性渲染（不抛错） ===== */
function hnavCurLang(){
  try { var s = sessionStorage.getItem("hondvo_lang"); if (s) return s; } catch(e){}
  return (document.documentElement && document.documentElement.getAttribute("lang")) || "en";
}
function dict(){
  // P1-11：数据源统一为 i18n.js 的 I18N（hnav_ 前缀），按当前语言展开为无前缀字典，
  // 使 bindLists / bindDrawer 的调用方式保持不变。
  var l = hnavCurLang(), d = {};
  if (typeof I18N === "undefined") return d;
  for (var k in I18N) {
    if (k.indexOf("hnav_") !== 0) continue;
    var e = I18N[k];
    /* 回落顺序必须是 en 优先：源语言 = en（2026-10-12 修正）。
       原为 e.zh || e.en —— 缺译文时会把中文抛给德语/日语用户。 */
    d[k.slice(5)] = (e && (e[l] || e.en || e.zh)) || "";
  }
  return d;
}


/* list → ul */
/* 产品三 Tab 下拉子项跳转（绑定到新 Tab 逻辑） */
function bindNavTabGo(){
  document.querySelectorAll("svg path.drop-nav-ghost, .nav-tab-ghost").forEach(function(){});
}
function bindLists(){
  const d = dict();
  document.querySelectorAll("ul[data-list]").forEach(ul=>{
    const k = ul.getAttribute("data-list");
    var items = d[k];
    /* 资质下拉由证书产物驱动：后台加/删证书后自动同步，不再写死在 i18n 键里 */
    if (k === "qual_browse_items" && window.HONDVO_CERTS && window.HONDVO_CERTS.length) {
      var cl = (document.documentElement.getAttribute("lang") || "en").split("-")[0].toLowerCase();
      items = window.HONDVO_CERTS.map(function (c) {
        return (c.names && (c.names[cl] || c.names.en)) || c.slug;
      });
    }
    ul.innerHTML = "";
    /* ⚠️ i18n 里这些列表键的值是**逗号分隔的字符串**，不是数组
       （如 hnav_prod_browse_items: "输液与给药系统,体外诊断与采样（IVD）,呼吸系统,…"）。
       原实现只判 `Array.isArray(items)` ⇒ 一个子项都不渲染，
       于是「产品与服务 / 模具中心 / 资质实力…」下拉菜单的三列**长期是空的**
       —— 用户实测反馈"我的官网导航不见了"才发现（2026-10-14）。
       这里补上字符串分支（数组分支保留，两种形态都吃）。 */
    if (typeof items === "string" && items.trim()) {
      items = items.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    }
    if(Array.isArray(items)){
      items.forEach((text, idx)=>{
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#";
        a.textContent = text;
        // 目标页面兜底（未在下方 ITEM_LINK 显式列出的列表用）
        var PAGE_FALLBACK = {
          mold_browse_items:"page-mold", mold_discover_items:"page-mold", mold_learn_items:"page-mold",
          qual_browse_items:"page-qualifications", qual_discover_items:"page-qualifications", qual_manage_items:"page-qualifications",
          faq_browse_items:"page-faq", faq_discover_items:"page-faq",
          about_browse_items:"page-about", about_discover_items:"page-about", about_contact_items:"page-about",
          contact_browse_items:"page-contact", contact_discover_items:"page-contact", contact_loc_items:"page-contact",
          contact_join_items:"page-careers"
        };
        var pageKey = PAGE_FALLBACK[k];
        // 页面内锚点（按 data-list + 下标映射；data-scroll-to 支持跨页跳转后滚动到指定版块）
        // 保留为兜底：若日后新增的列表没在下方 ITEM_LINK 里显式登记，
        // 仍能按「整列 → 同一页面（+可选锚点）」的旧行为工作。
        var ANCHOR_MAP = {};
        /* ══ 2026-09-29 导航审查后重建 ══════════════════════════════════════
           每个子项显式给出 { page, tab, id }：
             page = 目标页；tab = 产品页三分类（跨 Tab 时先切 Tab 再定位）；
             id   = 页面内真实存在的版块/条目 id（JS 动态生成的条目标了稳定 id：
                    prod-<tab>-<i> / mold-cap-<key> / mold-flow-<n> / mold-qc-<K> / qual-eq-<key>）。
           `data-scroll-tab` 由下方统一滚动处理器读取；缺 tab/id 时自动跳过该步。
           ⚠️ 改这张表前请先跑 _check_nav_links.js —— 它会断言每个 id 在页面真实存在。 */
        var ITEM_LINK = {
          /* —— 产品与服务：三 Tab 的真实折叠条目 —— */
          prod_browse_items: [
            { page:"page-products", tab:"browse", id:"prod-browse-0" },
            { page:"page-products", tab:"browse", id:"prod-browse-1" },
            { page:"page-products", tab:"browse", id:"prod-browse-2" },
            { page:"page-products", tab:"browse", id:"prod-browse-3" }
          ],
          prod_discover_items: [
            { page:"page-products", tab:"discover", id:"prod-discover-0" },
            { page:"page-products", tab:"discover", id:"prod-discover-1" },
            { page:"page-products", tab:"discover", id:"prod-discover-2" }
          ],
          prod_industries_items: [
            { page:"page-products", tab:"industries", id:"prod-industries-0" },
            { page:"page-products", tab:"industries", id:"prod-industries-1" },
            { page:"page-products", tab:"industries", id:"prod-industries-2" },
            { page:"page-products", tab:"industries", id:"prod-industries-3" }
          ],
          /* —— 模具中心：模具能力 / 制造工艺 / 质量体系（均为模具页真实版块）—— */
          mold_browse_items: [
            { page:"page-mold", id:"mold-cap-ivd" },
            { page:"page-mold", id:"mold-cap-interv" },
            { page:"page-mold", id:"mold-cap-drug" },
            { page:"page-mold", id:"mold-cap-lsr" }
          ],
          mold_discover_items: [
            { page:"page-mold", id:"mold-flow-1" },
            { page:"page-mold", id:"mold-flow-2" },
            { page:"page-mold", id:"mold-flow-3" },
            { page:"page-mold", id:"mold-flow-4" },
            { page:"page-mold", id:"mold-flow-5" },
            { page:"page-mold", id:"mold-flow-6" }
          ],
          mold_learn_items: [
            { page:"page-mold", id:"mold-qc-IQC" },
            { page:"page-mold", id:"mold-qc-IPQC" },
            { page:"page-mold", id:"mold-qc-OQC" },
            { page:"page-mold", id:"mold-qc-CMM" }
          ],
          /* —— 资质实力：证书 / 环境与验证 / 加工与检测设备 —— */
          qual_browse_items: [
            { page:"page-qualifications", id:"qual-cert-13485" },
            { page:"page-qualifications", id:"qual-cert-9001" }
          ],
          qual_discover_items: [
            { page:"page-qualifications", id:"qual-env" },
            { page:"page-qualifications", id:"qual-iqoq" }
          ],
          qual_manage_items: [
            { page:"page-qualifications", id:"qual-eq-cnc" },
            { page:"page-qualifications", id:"qual-eq-edm" },
            { page:"page-qualifications", id:"qual-eq-wire" },
            { page:"page-qualifications", id:"qual-eq-grinder" },
            { page:"page-qualifications", id:"qual-eq-injection" },
            { page:"page-qualifications", id:"qual-eq-qc" }
          ],
          /* —— 常见问题：六个真实分组 + 资料订阅 + 友链 —— */
          faq_browse_items: [
            { page:"page-faq", id:"fq-group-1" },
            { page:"page-faq", id:"fq-group-2" },
            { page:"page-faq", id:"fq-group-3" },
            { page:"page-faq", id:"fq-group-4" },
            { page:"page-faq", id:"fq-group-5" },
            { page:"page-faq", id:"fq-group-6" }
          ],
          faq_discover_items: [
            { page:"page-faq", id:"faq-subscribe" }
          ],
          /* —— 关于我们：公司 / 团队与案例 / 联络方式 —— */
          about_browse_items: [
            { page:"page-about", id:"about-who" },
            { page:"page-about", id:"about-values" },
            { page:"page-about", id:"about-spirit" }
          ],
          about_discover_items: [
            { page:"page-about", id:"about-team" },
            { page:"page-about", id:"about-cases" },
            { page:"page-about", id:"about-partners" }
          ],
          about_contact_items: [
            { page:"page-contact", id:"contact-form" },
            { page:"page-contact", id:"ct-offices" },
            { page:"page-careers" }
          ],
          /* —— 联系我们：销售 / 支持 / 地点 / 加入我们 —— */
          contact_browse_items: [
            { page:"page-contact", id:"contact-form" },
            { page:"page-contact", id:"ct-offices" },
            { page:"page-contact", id:"ct-contact-line" }
          ],
          /* 2026-11-20：资料下载板块已删除，导航"下载中心"入口同步移除（原第 2 项指向 faq-downloads，已是死锚点）。
             列表项数必须与 hnav_contact_discover_items 的逗号分隔项数一致，否则会错位。 */
          contact_discover_items: [
            { page:"page-contact", id:"contact-form" },
            { page:"page-faq", id:"faq-qa" }
          ],
          contact_loc_items: [
            { page:"page-contact", id:"ct-offices" },
            { page:"page-about", id:"partner-map" },
            { page:"page-contact", id:"contact-form" }
          ],
          contact_join_items: [
            { page:"page-careers" }
          ]
        };
        {
          var override = ITEM_LINK[k] && ITEM_LINK[k][idx];
          if (k === "qual_browse_items" && window.HONDVO_CERTS && window.HONDVO_CERTS[idx]) {
            override = { page: "page-qualifications", id: "qual-cert-" + window.HONDVO_CERTS[idx].slug };
          }
          if (override) {
            a.href = "#" + override.page;
            if (override.tab) a.setAttribute("data-scroll-tab", override.tab);
            if (override.id) a.setAttribute("data-scroll-to", override.id);
          } else {
            if (pageKey) a.href = "#" + pageKey;
            var anchors = ANCHOR_MAP[k];
            if (anchors && anchors[idx]) a.setAttribute("data-scroll-to", anchors[idx]);
          }
        }
        li.appendChild(a);
        ul.appendChild(li);
      });
    }
  });
}
/* 证书产物异步到达后重绑一次导航（fetch 完成晚于首次 bindLists） */
document.addEventListener('hondvo:certs', function(){ try { bindLists(); } catch (e) {} });

/* 语言浮窗（纯文字单列）*/
function bindLangPop(){
  const pop = document.getElementById("lang-pop");
  pop.innerHTML = "";
  HNAV_LANGS.forEach(([code,label])=>{
    const b = document.createElement("button");
    b.setAttribute("data-code",code);
    if(code===hnavCurLang()) b.className = "on";
    b.textContent = label;
    b.addEventListener("click", e=>{
      e.stopPropagation();
      if(code===hnavCurLang()){document.querySelector(".hnav-lang").classList.remove("open");return}

      if (typeof window.switchLang === "function") { try { window.switchLang(code); } catch(e){ console.warn("[hnav switchLang]", e); } }
      const wrap = document.querySelector(".hnav-lang-btn");
      wrap.classList.add("is-switching");              // 顶栏文字淡出
      // 下拉列表 / 抽屉 / 浮窗 active 态的重建已由 hondvo:lang 事件统一处理（见下方监听）
      setTimeout(()=>{
        wrap.classList.remove("is-switching");         // 顶栏新文字淡入
      },180);
      document.querySelector(".hnav-lang").classList.remove("open");
    });
    pop.appendChild(b);
  });
}

/* 抽屉 */
function bindDrawer(){
  const sheet = document.getElementById("hnav-drawer-sheet");
  const d = dict();
  // 2026-09-29 导航梳理：
  //  1) 补齐原缺失的一级入口：首页 / 新闻动态 / 人才招聘
  //  2) 修正「资质实力」原硬拼 #page-qual（该 id 不存在）→ 实际为 #page-qualifications
  const ITEMS = [
    ["home","page-home"],
    ["products","page-products"],
    ["mold","page-mold"],
    ["qual","page-qualifications"],
    ["faq","page-faq"],
    ["news","page-news"],
    ["about","page-about"],
    ["contact","page-contact"],
    ["careers","page-careers"]
  ];
  // 2026-12-29：抽屉顶部原为 --nav-h 留白（~102px 空带），改放品牌头（logo + HONDVO）
  var brandHtml = `<div class="hnav-drawer-brand"><img src="images/logo-mark.webp" width="30" height="27" alt="" aria-hidden="true"><span>HONDVO</span></div>`;
  sheet.innerHTML = brandHtml + ITEMS.map(([k,id])=>{
    return `<div class="group"><a href="#${id}">${d["nav_"+k]||""}</a></div>`;
  }).join("") + `<a href="#page-contact" class="cta">${d.cta||""}</a>`;
}

/* ===== 交互：菜单悬停/点击切换 panel ===== */
function setupMenuInteractions(){
  let closeTimer = null;
  const items = document.querySelectorAll(".hnav-item");
  items.forEach(li=>{
    const link = li.querySelector(".hnav-link");
    li.addEventListener("mouseenter", ()=>{
      if(closeTimer){clearTimeout(closeTimer); closeTimer=null;}
      items.forEach(o=>{if(o!==li) o.classList.remove("open");});
      li.classList.add("open");
    });
    li.addEventListener("mouseleave", ()=>{
      if(closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(()=>{ li.classList.remove("open"); }, 180);
    });
    // P1-21：键盘可达 —— 焦点进入菜单项即展开，焦点离开整项后收起
    li.addEventListener("focusin", ()=>{
      if(closeTimer){clearTimeout(closeTimer); closeTimer=null;}
      items.forEach(o=>{if(o!==li) o.classList.remove("open");});
      li.classList.add("open");
    });
    li.addEventListener("focusout", (e)=>{
      if(li.contains(e.relatedTarget)) return;
      li.classList.remove("open");
    });
    if(link){
      link.addEventListener("click", e=>{
        const wasOpen = li.classList.contains("open");
        items.forEach(o=>o.classList.remove("open"));
        if(!wasOpen) li.classList.add("open");
      });
    }
  });
}

/* ===== 交互：语言 + 抽屉 ===== */
function setupGlobalInteractions(){
  document.addEventListener("keydown", e=>{
    if(e.key==="Escape"){
      document.querySelectorAll(".hnav-item.open,.hnav-lang.open,.hnav-drawer.open").forEach(o=>o.classList.remove("open"));
    }
  });
  document.addEventListener("click", e=>{
    if(!e.target.closest(".hnav-menu,.hnav-lang,.hnav-lang-pop,.hnav-drawer,.hnav-burger")){
      document.querySelectorAll(".hnav-item.open,.hnav-lang.open").forEach(o=>o.classList.remove("open"));
    }
  });
  document.getElementById("lang-btn").addEventListener("click", e=>{
    e.stopPropagation();
    window.HNDVO_closeSearch && window.HNDVO_closeSearch();
    document.querySelector(".hnav-lang").classList.toggle("open");
  });
  const burger = document.getElementById("hnav-burger");
  const drawer = document.getElementById("hnav-drawer");
  burger.addEventListener("click", ()=>{
    drawer.classList.toggle("open");
    burger.classList.toggle("open");
  });
  drawer.addEventListener("click", e=>{ if(e.target.id==="hnav-drawer"){ drawer.classList.remove("open"); burger.classList.remove("open"); } });
  // 2026-12-29：点击抽屉内的任一菜单项/底部 CTA 后，抽屉自动收边关闭（原行为：跳转后抽屉仍开着，遮住正文与主要操作）
  const drawerSheet = document.getElementById("hnav-drawer-sheet");
  if (drawerSheet) {
    drawerSheet.addEventListener("click", e=>{
      const item = e.target && e.target.closest ? e.target.closest("a,button") : null;
      if (!item) return;
      drawer.classList.remove("open");
      burger.classList.remove("open");
    });
  }
}

/* ===== 导航高度同步（P1-18）=====
   921–1280px 时 .hnav-inner 会折成两行，导航实际高度大于写死的 68px，
   导致 .search-panel 的 top 偏小、面板被导航遮住。此处把真实高度写入 --nav-h，
   由 CSS 消费（.search-panel 的 top / max-height）。 */
(function () {
  var nav = document.querySelector('.hnav');
  if (!nav) return;
  function syncNavHeight() {
    try {
      document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
    } catch (e) {}
  }
  window.addEventListener('resize', syncNavHeight, { passive: true });
  window.addEventListener('load', syncNavHeight);
  // 导航高度变化未必由窗口 resize 引起（如语言切换后文字变长换行）
  if (typeof window.ResizeObserver === 'function') {
    try { new ResizeObserver(syncNavHeight).observe(nav); } catch (e) {}
  }
  syncNavHeight();
})();

/* ===== 语言变更 → 重建 JS 生成内容 =====
   导航下拉列表（ul[data-list]）、抽屉、语言浮窗的 active 态由 JS 生成，
   不是 [data-lang-key] 静态节点，switchLang 的遍历覆盖不到，须在此统一重建。
   由 i18n.js 的 switchLang 末尾派发 hondvo:lang（P1-20 事件总线）。 */
/* ===== 顶栏语言按钮文案同步 =====
   #lang-label 的初值在 HTML 里写死为「中文」，而 switchLang 只改 [data-lang-key] 节点、
   改不到它（它没有该属性）。此前更新逻辑只挂在 hondvo:lang 上，
   而**页面加载时不会派发该事件** → 刷新后按钮恒显示「中文」，
   与页面实际语言（?lang=xx / sessionStorage）不一致。
   抽成函数供「启动」与「语言变更」两处复用。 */
function syncLangLabel() {
  try {
    const ll = document.getElementById("lang-label");
    if (!ll) return;
    /* 2026-11-20：改成显示语言**代码**（EN / ZH / DE …），与新闻详情页的语言按钮一致。
       原来取 d.lang（语言全称，如 English / 简体中文），一行标签宽度随语言跳动，
       且与详情页的 EN 胶囊不统一。 */
    const code = document.documentElement.getAttribute('lang') || 'en';
    ll.textContent = String(code).slice(0, 2).toUpperCase();
  } catch (err) {
    console.warn("[hnav lang-label]", err);
  }
}

document.addEventListener("hondvo:lang", function () {
  try {
    bindLists();
    bindLangPop();
    bindDrawer();
    syncLangLabel();
    // 2026-10-05：切语言后对 hero 标题重新执行逐字入场动画
    // （i18n 已把文案换成新语言，这里重跑使动画节奏与首屏一致）
    if (typeof window.HONDVO_splitHeroChars === 'function') {
      window.HONDVO_splitHeroChars();
    }
  } catch (err) {
    console.warn("[hnav lang]", err);
  }
});

/* ===== 启动 ===== */
(function init(){
  try{
    bindLists();
    bindLangPop();
    bindDrawer();
    setupMenuInteractions();
    setupGlobalInteractions();
    syncLangLabel();          // 2026-10-05：刷新后顶栏语言按钮须与页面实际语言一致
  }catch(err){
    console.warn("[hnav init error]", err);
  }
})();


/* ═══════════ 产品页三 Tab 切换逻辑（2026-09-03 重构）═══════════ */
(function(){
  var TS_KEY = "hondvo_prod_tab";
  var TABS = { browse: "ptab-browse", discover: "ptab-discover", industries: "ptab-industries" };
  var LS = (typeof window.sessionStorage !== "undefined") ? window.sessionStorage : null;
  var pickedTab = "browse";   // 用户最后明确选定的 Tab（点击/URL 定位），hover 临切后回退到这里

  /* ══ 产品页折叠数据（2026-09-04 重构：同「模具中心」accordion，弃用概念卡/右侧抽屉）══
     图标：产品线简写；item 展开后展示特点字段 + 产品清单 chip */
  var PROD_ACC = {
    /* 2026-09-22 重构：browse / industries 与首页「核心业务 / 应用行业」共用同一份 i18n 数据源。
       t = 标题 key，d = 描述 key，tags = 标签 key 数组；三者均按当前语言实时解析，
       语言切换时整块重建，确保产品与服务页与首页永不脱节。
       discover 暂保留旧结构（待单独决定），渲染函数对两种结构均兼容。 */
    browse: [
      /* 2026-11-19 v3：每张图带自己的描述/标签，轮播切换时文案同步换。
         描述用内嵌 {zh,en}，其余 6 语言回落 en（图注不新开 i18n 键）。 */
      { img:"images/core_medical_1.webp", icon:"ID",
        t:"prod1_title", d:"home_prod1_desc",
        tags:["prod1_tag1","prod1_tag2","prod1_tag3","prod1_tag4"],
        photos:[
          {src:"images/core_medical_1.webp",
           desc:'slide_browse_0_0_desc',
           tags:'slide_browse_0_0_tags'},
          {src:"images/prod_enteral.webp",
           desc:'slide_browse_0_1_desc',
           tags:'slide_browse_0_1_tags'},
          {src:"images/prod_injection.webp",
           desc:'slide_browse_0_2_desc',
           tags:'slide_browse_0_2_tags'}]},
      { img:"images/core_medical_2.webp", icon:"IVD",
        t:"prod2_title", d:"home_prod2_desc",
        tags:["prod2_tag1","prod2_tag2","prod2_tag3","prod2_tag4"],
        photos:[
          {src:"images/core_medical_2.webp",
           desc:'slide_browse_1_0_desc',
           tags:'slide_browse_1_0_tags'},
          {src:"images/ivd_mold_1.webp",
           desc:'slide_browse_1_1_desc',
           tags:'slide_browse_1_1_tags'},
          {src:"images/core_mold_3.webp",
           desc:'slide_browse_1_2_desc',
           tags:'slide_browse_1_2_tags'}]},
      { img:"images/prod_custom.webp", icon:"RS",
        t:"home_prod4_title", d:"home_prod4_desc",
        tags:["prod4_tag1","prod4_tag2","prod4_tag3","prod4_tag4"],
        photos:[
          {src:"images/prod_custom.webp",
           desc:'slide_browse_2_0_desc',
           tags:'slide_browse_2_0_tags'},
          {src:"images/prod_injection.webp",
           desc:'slide_browse_2_1_desc',
           tags:'slide_browse_2_1_tags'}]},
      { img:"images/workshop_1.webp", icon:"PK",
        t:"home_prod5_title", d:"home_prod5_desc",
        tags:["prod5_tag1","prod5_tag2","prod5_tag3","prod5_tag4"],
        photos:[
          {src:"images/workshop_1.webp",
           desc:'slide_browse_3_0_desc',
           tags:'slide_browse_3_0_tags'},
          {src:"images/workshop_2.webp",
           desc:'slide_browse_3_1_desc',
           tags:'slide_browse_3_1_tags'}]}
    ],
    /* ⚠️ 本段仍是「旧结构」（技术债：本该像 browse/industries 那样用 i18n 键）。
       2026-10-14 用户实测：切中文后这里**整块是英文** —— 因为 zh/en 两个字段写的都是英文，
       且渲染处写成 `en || zh`（en 永远优先）。现改为按当前语言取，并补齐中文。
       ⚠️ 目前只提供 zh/en：其它 6 语言回落 en（与之前表现一致，无退步）。 */
    discover: [
      { img:"images/prod_enteral.webp", icon:"SU", zh:"一次性耗材解决方案", en:"Single-use Consumables",
        pos:{ zh:"从模具设计到批量注塑交付的一站式一次性耗材生产，洁净可控、成本可预期。",
              en:"End-to-end single-use consumables — from mold design to volume injection molding, clean and controlled with predictable cost." },
        fields:{
          zh:[
            { k:"典型应用", v:"采血管 · 输液部件 · 采样耗材" },
            { k:"工艺", v:"高速多腔模具 · 全自动产线" }
          ],
          en:[
            { k:"Typical Applications", v:"Blood collection tubes · Infusion components · Sampling consumables" },
            { k:"Process", v:"High-speed multi-cavity molds · Fully automated line" }
          ]
        },
        items:["Blood collection tubes","Infusion components","Sampling consumables"],
        photos:[
          {src:"images/prod_enteral.webp",desc:'slide_discover_0_0_desc'},
          {src:"images/core_medical_1.webp",desc:'slide_discover_0_1_desc'},
          {src:"images/prod_injection.webp",desc:'slide_discover_0_2_desc'}] },
      { img:"images/prod_custom.webp", icon:"IVD", zh:"IVD 试剂盒方案", en:"IVD Kit Solutions",
        pos:{ zh:"微流控结构、试剂腔与卡盒外壳的高精密注塑——尺寸精准、外观优异。",
              en:"High-precision molding of microfluidic structures, reagent chambers and cartridge housings — precise dimensions with excellent appearance." },
        fields:{
          zh:[
            { k:"典型应用", v:"微流控芯片 · 试剂盒外壳 · 加样部件" },
            { k:"工艺", v:"微特征成型 · 薄壁精密注塑 · 光学级表面" }
          ],
          en:[
            { k:"Typical Applications", v:"Microfluidic chips · Kit housings · Sample-loading parts" },
            { k:"Process", v:"Micro-features · Thin-wall precision molding · Optical-grade surface" }
          ]
        },
        items:["Microfluidic chips","Kit housings","Sample-loading parts"],
        photos:[
          {src:"images/prod_custom.webp",desc:'slide_discover_1_0_desc'},
          {src:"images/core_medical_2.webp",desc:'slide_discover_1_1_desc'},
          {src:"images/ivd_mold_2.webp",desc:'slide_discover_1_2_desc'}] },
      { img:"images/prod_injection.webp", icon:"MI", zh:"微创器械零件", en:"Minimally Invasive Instrument Parts",
        pos:{ zh:"微精密器械零件注塑，满足 Class II 器械结构要求，批次质量稳定。",
              en:"Molding of micro precision instrument parts, meeting Class II device structure requirements with consistent batch quality." },
        fields:{
          zh:[
            { k:"典型应用", v:"穿刺器零件 · 内窥镜附件 · 手术手柄" },
            { k:"工艺", v:"微精密零件 · Class II 合规支持" }
          ],
          en:[
            { k:"Typical Applications", v:"Trocar parts · Endoscopic accessories · Surgical handles" },
            { k:"Process", v:"Micro precision parts · Class II compliance support" }
          ]
        },
        items:["Trocar parts","Endoscopic accessories","Surgical handles"],
        photos:[
          {src:"images/prod_injection.webp",desc:'slide_discover_2_0_desc'},
          {src:"images/prod_custom.webp",desc:'slide_discover_2_1_desc'},
          {src:"images/interv_mold_3.webp",desc:'slide_discover_2_2_desc'}] }
    ],
    industries: [
      /* 描述采用「场景口径」（home_sec_N_scene）：讲清该领域的典型使用场景与关键要求，
         与「浏览产品」（讲我们做什么产品）形成维度分工，避免两个 Tab 内容雷同。
         注：**不要**改回 home_prodN_desc —— 那是首页核心业务的产品口径描述，改它会连带首页一起变。 */
      { img:"images/core_medical_1.webp", icon:"ID",
        t:"home_sec_1_t", d:"home_sec_1_scene",
        tags:["home_sec_1_l1","home_sec_1_l2","home_sec_1_l3","home_sec_1_l4"],
        photos:[
          {src:"images/core_medical_1.webp",desc:'slide_industries_0_0_desc'},
          {src:"images/prod_enteral.webp",desc:'slide_industries_0_1_desc'}] },
      { img:"images/core_medical_2.webp", icon:"IVD",
        t:"home_sec_2_t", d:"home_sec_2_scene",
        tags:["home_sec_2_l1","home_sec_2_l2","home_sec_2_l3","home_sec_2_l4","home_sec_2_l5"],
        photos:[
          {src:"images/core_medical_2.webp",desc:'slide_industries_1_0_desc'},
          {src:"images/ivd_mold_2.webp",desc:'slide_industries_1_1_desc'}] },
      { img:"images/prod_custom.webp", icon:"RS",
        t:"home_sec_3_t", d:"home_sec_3_scene",
        tags:["home_sec_3_l1","home_sec_3_l2","home_sec_3_l3","home_sec_3_l4","home_sec_3_l5","home_sec_3_l6"],
        photos:[
          {src:"images/prod_custom.webp",desc:'slide_industries_2_0_desc'},
          {src:"images/prod_injection.webp",desc:'slide_industries_2_1_desc'}] },
      { img:"images/workshop_1.webp", icon:"PK",
        t:"home_sec_4_t", d:"home_sec_4_scene",
        tags:["home_sec_4_l1","home_sec_4_l2","home_sec_4_l3","home_sec_4_l4"],
        photos:[
          {src:"images/workshop_1.webp",desc:'slide_industries_3_0_desc'},
          {src:"images/workshop_2.webp",desc:'slide_industries_3_1_desc'}] }
    ]
  };

  var ACC_MAP = { browse: "prodAccBrowse", discover: "prodAccDiscover", industries: "prodAccIndustries" };

  function escProd(t){
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* —— 同「模具中心」互斥折叠：点开一个自动收起其他 —— */
  /* ══ i18n 取数（2026-09-22）════════════════════════════════════════════
     产品与服务页的「浏览产品 / 应用行业」与首页共用同一份 i18n 数据源，
     语言切换时整块重建，确保两处内容永远一致、且随语言实时切换。 */
  function accLang(){
    try {
      return (document.documentElement && document.documentElement.getAttribute("lang"))
          || sessionStorage.getItem("hondvo_lang") || "en";
    } catch (e) { return "en"; }
  }
  function accI18n(k){
    if (!k || typeof I18N === "undefined") return "";
    var e = I18N[k];
    if (!e) return "";
    /* en 为源语言 ⇒ 缺译文时回落 en，绝不回落中文（2026-10-12 修正） */
    return e[accLang()] || e.en || e.zh || "";
  }
  /* 旧结构（discover 段）的字段：支持「字符串」与「{zh,en,…} 多语言对象」两种形态。
     ⚠️ 2026-10-14 用户实测：切中文后「发现方案」卡片仍全英文 ——
        根因是旧结构写成 `g.en || g.zh`（**en 永远优先**）且 zh 值本身就是英文，
        等于这条链路完全没接语言。现在按当前语言取，缺译文回落 en（源语言）。 */
  function pickLang(v) {
    if (v && typeof v === "object") return v[accLang()] || v.en || v.zh || "";
    return v || "";
  }
  // 标题：新结构 t = i18n key；旧结构读 {zh,en}
  function accTitle(g){ return g.t ? accI18n(g.t) : pickLang(g); }
  // 描述：新结构 d = i18n key；旧结构读 pos（字符串或 {zh,en}）
  function accDesc(g){ return g.d ? accI18n(g.d) : pickLang(g.pos); }
  // 标签：新结构 tags = [i18n key]（全量）；旧结构由 fields 按 · 拆分（上限 4）
  function accTags(g){
    if (g.tags && g.tags.length) return g.tags.map(accI18n).filter(Boolean);
    var src = [];
    if (Array.isArray(g.fields)) src = g.fields;
    else if (g.fields && typeof g.fields === "object") src = g.fields[accLang()] || g.fields.en || [];
    var out = [], seen = {};
    src.forEach(function(f){
      String(f.v || "").split("·").forEach(function(s){
        s = s.replace(/^\s+|\s+$/g, "");
        if (s && !seen[s] && out.length < 4) { seen[s] = 1; out.push(s); }
      });
    });
    return out;
  }

  // force=true 时忽略「已构建」标记强制重建（语言切换用）
  function renderProdAcc(force){
    Object.keys(PROD_ACC).forEach(function(tab){
      var root = document.getElementById(ACC_MAP[tab]);
      if (!root) return;
      if (root.dataset.accBuilt && !force) return;
      var groups = PROD_ACC[tab] || [];

      /* 2026-11-19 市场部：三个 Tab 统一为「图在上、文案在下」。
         Browse 有 2–3 张图（轮播）；Discover / Application Areas 目前各 1 张（静态块，版面一致）。 */
      if (typeof window.HONDVO_buildFlow !== "function") return;   // 防御：主 IIFE 未就绪时下次还能重试
      window.HONDVO_buildFlow(root, groups.map(function(g, gi){
        return {
          /* 导航下拉靠 prod-<tab>-<i> 定位；版式改了但 id 契约不能断 */
          id: 'prod-' + tab + '-' + gi,
          title: accTitle(g),
          desc: accDesc(g),
          tags: accTags(g),
          photos: (g.photos && g.photos.length) ? g.photos : (g.img ? [g.img] : [])
        };
      }));
      root.dataset.accBuilt = "1";
    });
  }

  /* 语言切换 → 按新语言重建产品页折叠块（i18n.js 的 switchLang 末尾派发 hondvo:lang） */
  document.addEventListener("hondvo:lang", function(){
    try { renderProdAcc(true); } catch (e) { console.warn("[prodAcc lang]", e); }
  });

  function tabName(v){
    if (v === "browse" || v === "discover" || v === "industries") return v;
    return null;
  }

  function prodTab(name){
    if (!tabName(name)) name = "browse";
    var root = document.querySelector(".prod-tabs");
    if (!root) return;
    document.querySelectorAll(".prod-tab-btn").forEach(function(b){
      var on = b.getAttribute("data-tab") === name;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".prod-tab-panel").forEach(function(p){
      var on = p.getAttribute("data-panel") === name;
      p.classList.toggle("is-active", on);
    });
    // 切换栏目后自动收起所有已展开的折叠项
    root.querySelectorAll(".prod-item.open").forEach(function(el){ el.classList.remove("open"); });
    if (LS) LS.setItem(TS_KEY, name);
  }

  // 打开产品页并切到指定 Tab（保持主 hash 干净，避免破坏 CSS :target 切页）
  function openTab(name){
    if (!tabName(name)) name = "browse";
    pickedTab = name;
    if ((location.hash || "").replace(/^#/, "") !== "page-products") {
      location.hash = "#page-products";
    }
    prodTab(name);
    var panel = document.getElementById(TABS[name]);
    if (panel) setTimeout(function(){ panel.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
  }

  function bindProdTabLinks(){
    // 事件委托：覆盖动态注入的页脚/抽屉内 [data-goto-tab] 链接（绑定一次永久生效）
    document.addEventListener("click", function(e){
      var a = e.target.closest ? e.target.closest("[data-goto-tab]") : null;
      if (a && a.getAttribute("data-goto-tab")) {
        e.preventDefault();
        openTab(a.getAttribute("data-goto-tab"));
      }
    });
  }

  // 支持 URL 定位：#page-products/tab:browse（打开时自动回退纯净 hash 并切 Tab）
  function applyProductHash(){
    var h = location.hash || "";
    var m = /#page-products\/(?:tab:)?([a-z]+)/i.exec(h);
    if (m && tabName(m[1])) {
      history.replaceState(null, "", "#page-products");
      pickedTab = m[1];
      prodTab(m[1]);
      setTimeout(function(){
        var panel = document.getElementById(TABS[m[1]]);
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return;
    }
    if (h.indexOf("page-products") !== -1) {
      // 无显式 Tab：优先 sessionStorage 记忆，否则默认浏览产品
      var mem = LS ? LS.getItem(TS_KEY) : null;
      pickedTab = tabName(mem) || "browse";
      prodTab(pickedTab);
    }
  }

  function ensureProductsDefault(){
    if ((location.hash || "").indexOf("page-products") !== -1) {
      applyProductHash();
    }
  }

  // P1-21：role=tablist 的方向键导航（←/→/Home/End），并同步 aria-selected
  (function bindTabKeyboard(){
    var tabNav = document.querySelector(".prod-tab-nav");
    if (!tabNav || tabNav._kbBound) return;
    tabNav._kbBound = true;
    tabNav.addEventListener("keydown", function (e) {
      if (["ArrowRight","ArrowLeft","Home","End"].indexOf(e.key) < 0) return;
      var btns = Array.prototype.slice.call(tabNav.querySelectorAll(".prod-tab-btn"));
      if (!btns.length) return;
      var i = btns.indexOf(document.activeElement);
      if (i < 0) { for (var k = 0; k < btns.length; k++) { if (btns[k].classList.contains("is-active")) { i = k; break; } } }
      if (i < 0) i = 0;
      if (e.key === "ArrowRight") i = (i + 1) % btns.length;
      else if (e.key === "ArrowLeft") i = (i - 1 + btns.length) % btns.length;
      else if (e.key === "Home") i = 0;
      else i = btns.length - 1;
      e.preventDefault();
      btns[i].focus();
      btns[i].click();
    });
  })();

  // 点击：固定选定 Tab（永久选中）
  document.querySelectorAll(".prod-tab-btn").forEach(function(b){
    b.addEventListener("click", function(){
      pickedTab = b.getAttribute("data-tab");
      prodTab(pickedTab);
    });
  });

  // C5：悬停只做下划线预览（.is-hovered），不再切换面板内容。
  // 原实现在 previewTab() 内同时调用 prodTab()，鼠标扫过三个 Tab 会连续
  // 重建面板 DOM（面板内含大量卡片）。现改为：内容切换仅由「点击 /
  // 键盘方向键 / 导航下拉 openTab()」触发，悬停仅移动下划线。
  function initTabHover(){
    var nav = document.querySelector(".prod-tab-nav");
    if (!nav) return;
    var btns = nav.querySelectorAll(".prod-tab-btn");
    var previewBorder = function(name){
      document.querySelectorAll(".prod-tab-btn").forEach(function(b){
        b.classList.toggle("is-hovered", b.getAttribute("data-tab") === name && !b.classList.contains("is-active"));
        b.classList.remove("is-hovered2");
      });
    };
    btns.forEach(function(b){
      b.addEventListener("mouseenter", function(){ previewBorder(b.getAttribute("data-tab")); });
    });
    nav.addEventListener("mouseleave", function(){
      document.querySelectorAll(".prod-tab-btn").forEach(function(b){ b.classList.remove("is-hovered"); });
    });
  }

  window.addEventListener("hashchange", function(){ applyProductHash(); });

  /* M4-P3（2026-11-27）：产品线 / 应用行业的图标与图片序列由后台维护，
     产物 assets/data/product-lines.json 只覆盖**结构与图**，文案键（t/d/tags）不动 —— 文案仍在 i18n。
     拿不到产物就保持静态结构（官网不能因一个 JSON 挂掉）。 */
  function applyProdLines(j){
    if(!j) return false;
    var changed = false;
    ["browse","industries"].forEach(function(tab){
      var items = j[tab];
      if(!Array.isArray(items) || !items.length) return;
      var list = PROD_ACC[tab] || [];
      items.forEach(function(src){
        var idx = parseInt(String(src.slug || "").split("-").pop(), 10) - 1;
        if(!(idx >= 0 && idx < list.length)) return;
        if(src.icon) list[idx].icon = src.icon;
        if(src.img) list[idx].img = src.img;
        if(src.photos && src.photos.length) list[idx].photos = src.photos;
        changed = true;
      });
    });
    return changed;
  }
  (function loadProdLines(){
    if(typeof fetch !== "function") return;
    fetch("assets/data/product-lines.json", { cache: "no-cache" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(j){
        if(!applyProdLines(j)) return;
        try { renderProdAcc(true); } catch(e){ /* 兜底：保留既有渲染 */ }
      })
      .catch(function(){ /* 保留静态兜底 */ });
  })();

  function init3(){
    bindProdTabLinks();
    renderProdAcc();
    initTabHover();
    ensureProductsDefault();
  }
  if (document.readyState === "complete" || document.readyState === "interactive") { setTimeout(init3, 0); }
  else { document.addEventListener("DOMContentLoaded", init3); }

  // 暴露给 bindLists 生成的导航下拉子项
  window.prodTabsOpen = openTab;
  // 只切 Tab、不滚动：供导航下拉「跨 Tab 定位到具体条目」用（由统一滚动处理器调用）
  window.prodTabsSelect = prodTab;
})();


/* ═══════════ CAREERS · 人才理念轮播（2026-09-29 按 PPT 内容策划新增）═══════════
   轨道即滚动容器（CSS scroll-snap），箭头/圆点用 scrollTo 驱动，滚动时回写圆点。
   ⚠️ 圆点刻意不用 <a href="#..."> 锚点：本站是 :target 路由，非页面 hash 会让所有
      .page 失去 :target 而全部隐藏（白屏）——这也是页脚社交图标要拦截 #social- 的同因。 */
(function () {
  'use strict';
  var track = document.getElementById('cr-track');
  var dotsBox = document.getElementById('cr-dots');
  var prev = document.getElementById('cr-prev');
  var next = document.getElementById('cr-next');
  if (!track || !dotsBox) return;

  var slides = Array.prototype.slice.call(track.querySelectorAll('.cr-slide'));
  if (slides.length < 2) return;

  var current = 0;
  var dots = [];

  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cr-dot' + (i === 0 ? ' on' : '');
    b.setAttribute('aria-label', 'Slide ' + (i + 1));
    b.addEventListener('click', function () { go(i); });
    dotsBox.appendChild(b);
    dots.push(b);
  });

  function sync(i) {
    current = i;
    dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
  }
  function go(i) {
    var n = slides.length;
    i = ((i % n) + n) % n;                       // 两端循环
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    sync(i);
  }

  if (prev) prev.addEventListener('click', function () { go(current - 1); });
  if (next) next.addEventListener('click', function () { go(current + 1); });

  // 手动拖动 / 滚动后回写圆点（rAF 节流）
  var raf = null;
  track.addEventListener('scroll', function () {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = null;
      var w = track.clientWidth || 1;
      var i = Math.round(track.scrollLeft / w);
      if (i !== current && i >= 0 && i < slides.length) sync(i);
    });
  }, { passive: true });

  // 键盘可达：焦点在轨道内时左右方向键翻屏
  track.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    go(current + (e.key === 'ArrowRight' ? 1 : -1));
  });

  sync(0);
})();

/* ═══════════ 联系页地图（2026-12-04）═══════════════════════════════
   目标：① 优先用 Google Maps（市场部要求，海外客户最熟）；
        ② Google 在境内直连不通时不要留一张报错图 —— 探活失败自动回落 Leaflet + OSM；
        ③ 图上固定显示公司信息卡（名称 + 地址），不依赖地图厂商是否渲染地名。

   ⚠️ **坐标系**：markup 里存的是 **WGS-84（GPS）**，来自高德 POI 换算核对
      （与市场部给的坐标差 13–16m）。Google 用 WGS，直接给；
      高德瓦片是 GCJ-02 底图，画之前必须 wgs2gcj 转一次，否则偏 ~530m。
      反过来（把国内坐标当 GPS 用）也会偏，别搞反方向。
   ⚠️ Leaflet 与 OSM 瓦片只作回落，脚本内置在 assets/vendor/leaflet/，不挂 CDN。 */
(function () {
  var els = [].slice.call(document.querySelectorAll('.ct-map-body'));
  if (!els.length) return;

  /* ── GCJ-02 → WGS-84（国内坐标 → GPS 坐标） ── */
  var PI = Math.PI, A = 6378245.0, EE = 0.00669342162296594323;
  function tLat(x, y) {
    var r = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    r += (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
    r += (20 * Math.sin(y * PI) + 40 * Math.sin(y / 3 * PI)) * 2 / 3;
    r += (160 * Math.sin(y / 12 * PI) + 320 * Math.sin(y * PI / 30)) * 2 / 3;
    return r;
  }
  function tLng(x, y) {
    var r = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    r += (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
    r += (20 * Math.sin(x * PI) + 40 * Math.sin(x / 3 * PI)) * 2 / 3;
    r += (150 * Math.sin(x / 12 * PI) + 300 * Math.sin(x / 30 * PI)) * 2 / 3;
    return r;
  }
  function wgs2gcj(lng, lat) {
    var dLat = tLat(lng - 105, lat - 35), dLng = tLng(lng - 105, lat - 35);
    var rad = lat / 180 * PI, m = 1 - EE * Math.sin(rad) * Math.sin(rad), sm = Math.sqrt(m);
    dLat = (dLat * 180) / ((A * (1 - EE)) / (m * sm) * PI);
    dLng = (dLng * 180) / (A / sm * Math.cos(rad) * PI);
    return [lng + dLng, lat + dLat];
  }

  /* ── Google 探活：no-cors 拿 favicon，2.5s 内没结果就判不可用 ── */
  var googleState = null;
  var googleWaiters = [];
  function probeGoogle(cb) {
    if (googleState !== null) { cb(googleState); return; }
    googleWaiters.push(cb);
    if (googleWaiters.length > 1) return;
    var settled = false;
    function done(ok) {
      if (settled) return;
      settled = true;
      googleState = ok;
      var list = googleWaiters.splice(0);
      for (var i = 0; i < list.length; i++) list[i](ok);
    }
    var t = window.setTimeout(function () { done(false); }, 2500);
    try {
      fetch('https://www.google.com/favicon.ico', { mode: 'no-cors', cache: 'no-store' })
        .then(function () { window.clearTimeout(t); done(true); })
        .catch(function () { window.clearTimeout(t); done(false); });
    } catch (e) { window.clearTimeout(t); done(false); }
  }

  function renderGoogle(el, lat, lng, label) {
    if (el.getAttribute('data-rendered') === '1') return;
    el.setAttribute('data-rendered', '1');
    var lang = (document.documentElement.getAttribute('lang') || 'en').split('-')[0];
    var f = document.createElement('iframe');
    f.title = label + ' on Google Maps';
    f.loading = 'lazy';
    f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    f.setAttribute('allowfullscreen', '');
    f.src = 'https://www.google.com/maps?q=' + lat + ',' + lng + '&z=17&hl=' + lang + '&output=embed';
    el.appendChild(f);
    var link = el.parentNode.querySelector('.ct-map-link');
    if (link && link.getAttribute('data-gl')) link.href = link.getAttribute('data-gl');
  }

  /* ── Leaflet 回落 ── */
  var lfLoading = false, lfQueue = [];
  function loadLeaflet(cb) {
    if (window.L) { cb(); return; }
    lfQueue.push(cb);
    if (lfLoading) return;
    lfLoading = true;
    if (!document.getElementById('leaflet-css')) {
      var l = document.createElement('link');
      l.id = 'leaflet-css';
      l.rel = 'stylesheet';
      l.href = 'assets/vendor/leaflet/leaflet.css';
      document.head.appendChild(l);
    }
    var sc = document.createElement('script');
    sc.src = 'assets/vendor/leaflet/leaflet.js';
    sc.onload = function () {
      var q = lfQueue.splice(0);
      for (var i = 0; i < q.length; i++) q[i]();
    };
    sc.onerror = function () { lfLoading = false; };
    document.head.appendChild(sc);
  }

  /* ── 回落地图：高德瓦片 ──
     为什么不是 OSM：本机实测 tile.openstreetmap.org 12s 超时（0 字节），
     而 webrd0x.is.autonavi.com 0.18s 返回 —— 境内访客只有高德这条能出图。
     ⚠️ 高德瓦片是 GCJ-02 底图，标记必须用 GCJ 坐标（WGS→GCJ 换算后再画）。
     ⚠️ 这是未授权的瓦片端点；正式做法是申请高德 JS API 的免费 key（日额度足够），
        届时把这里换成 AMap.TileLayer 即可，坐标已经在上面的 wgs2gcj 里备好了。 */
  function renderLeaflet(el, wlat, wlng, label) {
    loadLeaflet(function () {
      if (el.getAttribute('data-rendered') === '1') return;
      el.setAttribute('data-rendered', '1');
      var g = wgs2gcj(wlng, wlat);
      var box = document.createElement('div');
      box.style.cssText = 'position:absolute;inset:0;z-index:0';
      el.insertBefore(box, el.firstChild);
      var map = window.L.map(box, { scrollWheelZoom: false, attributionControl: true })
        .setView([g[1], g[0]], 17);
      window.L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
        subdomains: '1234', maxZoom: 19, attribution: '&copy; 高德地图'
      }).addTo(map);
      var icon = window.L.divIcon({
        className: 'ct-pin-wrap',
        html: '<span class="ct-pin"><i></i>' + label + '</span><span class="ct-pin-dot"></span>',
        iconSize: [0, 0], iconAnchor: [0, 0]
      });
      window.L.marker([g[1], g[0]], { icon: icon, keyboard: false, title: label }).addTo(map);
      var link = el.parentNode.querySelector('.ct-map-link');
      if (link && link.getAttribute('data-amap')) link.href = link.getAttribute('data-amap');
    });
  }

  function build(el) {
    if (el.getAttribute('data-map-init') === '1') return;
    el.setAttribute('data-map-init', '1');
    /* 坐标以 WGS-84（GPS）存：与高德 POI 换算结果误差 13–16m，可直接给 Google/OSM 用。
       ⚠️ 不要再对这两个值做 GCJ 换算 —— 那是给"国内地图给的坐标"准备的，方向相反。 */
    var wlat = parseFloat(el.getAttribute('data-wgs-lat'));
    var wlng = parseFloat(el.getAttribute('data-wgs-lng'));
    if (!isFinite(wlat) || !isFinite(wlng)) return;
    var label = el.getAttribute('data-label') || '';
    probeGoogle(function (ok) {
      if (ok) renderGoogle(el, wlat, wlng, label);
      else renderLeaflet(el, wlat, wlng, label);
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].isIntersecting) { io.unobserve(list[i].target); build(list[i].target); }
      }
    }, { rootMargin: '300px' });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  } else {
    for (var k = 0; k < els.length; k++) build(els[k]);
  }
})();

/* ═══════════ 2026-12-29 移动端底部 CTA：滚动感知显示 ═══════════
   需求：向下滚动时隐藏、向上滚动时重新出现，过渡自然不闪烁。
   · 滚动容器有两个来源：SPA 各 .page 自身（overflow:hidden auto 内部滚动）与普通文档（window）；
     在 document 捕获阶段统一收 scroll 事件（scroll 不冒泡，但捕获阶段可达）。
   · rAF 节流 + 方向累积阈值 12px（触控回弹/惯性微抖不切换）+ CSS transform/opacity 过渡。 */
(function () {
  var cta = document.getElementById('mobile-cta');
  if (!cta) return;
  var lastY = null, acc = 0, hidden = false, raf = 0;
  function activeScroller() {
    var h = window.location.hash || '#page-home';
    var el = null;
    try { el = document.querySelector(h); } catch (e) { el = null; }
    return (el && el.classList && el.classList.contains('page') && el.scrollHeight > el.clientHeight + 4) ? el : null;
  }
  function currentY() {
    var p = activeScroller();
    if (p) return p.scrollTop;
    return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }
  function setHidden(v) {
    if (v === hidden) return;
    hidden = v;
    cta.classList.toggle('is-hidden', hidden);
  }
  function apply() {
    raf = 0;
    var y = currentY();
    if (lastY === null) { lastY = y; return; }
    if (y <= 6) { lastY = y; acc = 0; setHidden(false); return; }
    var d = y - lastY;
    lastY = y;
    if (d === 0) return;
    /* 只在「可见且向下」或「已隐藏且向上」时累积；中途反向立即清零 */
    if ((d > 0 && !hidden) || (d < 0 && hidden)) {
      acc += d;
      if (Math.abs(acc) >= 12) { setHidden(d > 0); acc = 0; }
    } else {
      acc = 0;
    }
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(apply); }
  document.addEventListener('scroll', onScroll, { capture: true, passive: true });
  window.addEventListener('hashchange', function () {
    lastY = null; acc = 0; setHidden(false);
    onScroll();
  });
  window.addEventListener('resize', function () { lastY = null; acc = 0; }, { passive: true });
  lastY = currentY();
})();
