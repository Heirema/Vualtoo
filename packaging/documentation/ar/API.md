<div dir="rtl" lang="ar">

# واجهة API في <bdi dir="ltr">Vualtoo {{VERSION}} — {{EDITION_LABEL}}</bdi>

## تحميل الإضافة

تحتوي الحزمة على ملف برمجي تقليدي داخل <bdi dir="ltr">`vualtoo/`</bdi>: وهو <bdi dir="ltr">`vualtoo.js`</bdi> في نسخة التطوير أو <bdi dir="ltr">`vualtoo.min.js`</bdi> في نسخة الإنتاج، مع <bdi dir="ltr">`vualtoo.css`</bdi>. وتعمل هذه الملفات عند فتحها محليا وعبر HTTP. حمل CSS وJavaScript من التوزيع نفسه، ثم أنشئ مثيلا واحدا فقط لكل مستند. صور زر الفتح وإعدادات القراءة مضمنة في JavaScript.

<div dir="ltr">

```html
<link rel="stylesheet" href="./vualtoo/vualtoo.css">
<script src="./vualtoo/{{SCRIPT_FILE}}"></script>
<div class="vualtoo-open" style="position:fixed;top:1rem;right:1rem"></div>
<script>
(async function () {
  const options = {
    mode: 'full',
    language: 'ar',
    persistence: false,
    configuration: '{"schema":"VUALTOO_CONFIGURATION_V1","schemaVersion":1,"zoom":1}'
  };
  window.accessibility = await Vualtoo.createVualtoo({
    ...options,
    onConfigurationChange(json, effectiveOptions) {
      // يمكن للصفحة حفظ هذه البيانات أو تعديلها أو تمريرها إلى شفرتها الخاصة.
      console.log(json, effectiveOptions);
    }
  });
})();
</script>
```

</div>

صورة العين الأصلية بصيغة SVG مضمنة في JavaScript: فلا يلزم الإشارة إلى أي ملف SVG لزر الفتح. تتعرف الإضافة على حاويات <bdi dir="ltr">`.vualtoo-open`</bdi> الفارغة (div أو span أو section أو button)، وتدرج الزر فيها، وتتولى معالجة النقر عليه. لا يلزم أي معرف؛ وتدعم الإضافة عدة مواضع، وكذلك المواضع التي تضاف بعد التهيئة. وتبقى الصفحة مسؤولة عن تحديد مواقعها.

تتضمن حزم التطوير والإنتاج كلتاهما تشخيص ARIA والتشخيص الذاتي النشط. لا يوجد خيار <bdi dir="ltr">`edition`</bdi>. يحدد مسار الملف البرمجي الحزمة؛ أما <bdi dir="ltr">`Vualtoo.edition`</bdi> فهو بيانات وصفية للاستعلام فقط. JavaScript في نسخة التطوير منسق لتسهيل القراءة، وفي نسخة الإنتاج مصغر. وتحتفظ النسختان بأسماء الدوال دون حذف أي دالة تشخيص.

## التعايش لكل مستند

تحجز <bdi dir="ltr">`Vualtoo.createVualtoo`</bdi> حضور الموقع تلقائيا قبل تعديل أي محتوى. ولا يحجز تحميل المكتبة وحده شيئا. لا يلزم نسخ أي وسم أو سمة حضور يدويا؛ ولا تقبل <bdi dir="ltr">`createVualtoo`</bdi> الخيارين <bdi dir="ltr">`provider`</bdi> و<bdi dir="ltr">`edition`</bdi>.

يستخدم العقد العام سمات العنصر <bdi dir="ltr">`html`</bdi> المشترك بين بيئات JavaScript المعزولة:

| السمة | القيمة |
|---|---|
| <bdi dir="ltr">`data-vualtoo-provider`</bdi> | <bdi dir="ltr">`site`</bdi> أو <bdi dir="ltr">`browser`</bdi> |
| <bdi dir="ltr">`data-vualtoo-protocol`</bdi> | <bdi dir="ltr">`1`</bdi> |
| <bdi dir="ltr">`data-vualtoo-version`</bdi> | الإصدار الدلالي للجهة المقدمة؛ وهو مستقل عن إصدار البروتوكول |
| <bdi dir="ltr">`data-vualtoo-status`</bdi> | <bdi dir="ltr">`initializing`</bdi> أو <bdi dir="ltr">`ready`</bdi> |
| <bdi dir="ltr">`data-vualtoo-instance`</bdi> | رمز معتم يحدد المالك |

يبقى الحجز عند إغلاق الشريط أو تعطيله بـ Off أو التبديل بين Full وLight. وتزيله <bdi dir="ltr">`destroy()`</bdi> أو حالة فشل التهيئة بعد إزالة الآثار والموارد. تكون الأولوية للموقع في كل صفحة؛ وتظل المستندات الأخرى مستقلة. وسيستخدم تكامل WordPress المستقبلي محرك الموقع نفسه وهذا البروتوكول، مع <bdi dir="ltr">`provider: 'site'`</bdi>.

توفر <bdi dir="ltr">`Vualtoo.coexistence`</bdi> القيمة <bdi dir="ltr">`protocol: 1`</bdi>، والدالة <bdi dir="ltr">`inspect(document)`</bdi> لفحص الحضور دون تغييره، والدالة <bdi dir="ltr">`acquire(document, { provider, version, onRelease, timeoutMs })`</bdi>. تعيد <bdi dir="ltr">`acquire`</bdi> كائن <bdi dir="ltr">`Promise`</bdi> لحجز، أو <bdi dir="ltr">`null`</bdi> للجهة المقدمة <bdi dir="ltr">`browser`</bdi> عندما يكون الموقع حاضرا أو ينتظر أولويته. يوفر الحجز <bdi dir="ltr">`ready()`</bdi> للإشارة إلى نجاح التهيئة، و<bdi dir="ltr">`release()`</bdi> لتحرير حجزه الخاص بعد التنظيف. يجب على الجهة المقدمة <bdi dir="ltr">`browser`</bdi> توفير <bdi dir="ltr">`onRelease`</bdi> وإكمال إزالة آثارها، بما فيها أي تنظيف غير متزامن، قبل تحرير الحجز. ولا يستطيع حجز قديم إزالة حجز مالك آخر.

إذا كان المتصفح يملك الصفحة بالفعل، يكتب الموقع السمة <bdi dir="ltr">`data-vualtoo-request`</bdi> على <bdi dir="ltr">`html`</bdi>، وتحتوي على JSON التالي: <bdi dir="ltr">`{"protocol":1,"provider":"site","id":"…"}`</bdi>. يحدد <bdi dir="ltr">`id`</bdi> الطلب. ينتظر الموقع تأكيد الإزالة قبل الحجز وتطبيق آثاره؛ ويمنع الطلب المعلق المتصفح من استعادة الصفحة. المهلة الافتراضية <bdi dir="ltr">`3000`</bdi> مللي ثانية، ويمكن تعديلها باستخدام <bdi dir="ltr">`timeoutMs`</bdi>. لا تستبدل العلامات غير المتوافقة أبدا.

| رمز الخطأ | الحالة |
|---|---|
| <bdi dir="ltr">`VUALTOO_ALREADY_INSTALLED`</bdi> | يوجد مثيل آخر للموقع؛ وتبقى الرسالة <bdi dir="ltr">`Vualtoo already exists in this document.`</bdi> |
| <bdi dir="ltr">`VUALTOO_COEXISTENCE_TIMEOUT`</bdi> | لم يصل تأكيد الإزالة المطلوبة خلال المهلة |
| <bdi dir="ltr">`VUALTOO_COEXISTENCE_CONFLICT`</bdi> | العلامة غير صالحة أو تستخدم بروتوكولا مجهولا؛ وتظل التهيئة محظورة |

تظل أسماء السمات ومفاتيح JSON والقيم التقنية والرموز متطابقة في جميع اللغات. يختبر التعايش مع المتصفح بواسطة محاكاة؛ ولا تقدم هذه الحزمة أو تثبت أي إضافة للمتصفح أو لـ WordPress.

## خيارات الإدخال والإخراج

| الخيار | القيم والأثر |
|---|---|
| <bdi dir="ltr">`mode`</bdi> | <bdi dir="ltr">`light`</bdi> أو <bdi dir="ltr">`full`</bdi>. الاختيار الأولي: Full، ما لم توجد تهيئة أو تفضيلات محفوظة قابلة للتطبيق. |
| <bdi dir="ltr">`language`</bdi> | <bdi dir="ltr">`fr`</bdi> و<bdi dir="ltr">`en`</bdi> و<bdi dir="ltr">`de`</bdi> و<bdi dir="ltr">`es`</bdi> و<bdi dir="ltr">`ar`</bdi>؛ تختزل وسوم المناطق إلى لغتها. واللغة الاحتياطية هي الإنجليزية. |
| <bdi dir="ltr">`persistence`</bdi> | قيمة منطقية. في التشغيل الأول: <bdi dir="ltr">`false`</bdi>. تحفظ <bdi dir="ltr">`true`</bdi> التهيئة الحالية وتغييراتها في localStorage. وتحذف <bdi dir="ltr">`false`</bdi> هذا الحفظ الخاص بـ Vualtoo فقط. ويستعاد تفضيل حفظ سبق تفعيله إذا لم يحدد الاستدعاء هذا الخيار صراحة. |
| <bdi dir="ltr">`configuration`</bdi> | سلسلة JSON لإعادة تمريرها وفق المخطط أدناه. يضبط محرك الوضع الحالي القيم المصدرة إلى صيغها المعتمدة. |
| <bdi dir="ltr">`onConfigurationChange`</bdi> | دالة <bdi dir="ltr">`(json, effectiveOptions)`</bdi>. تستقبل التغييرات والحالة الأولية. وهي مخصصة لكائن JavaScript؛ ولا تدرج الدوال في JSON القابل للنسخ. |

تتيح <bdi dir="ltr">`document`</bdi> ربطا صريحا بـ DOM، ولا تدرج في JSON. ويرتبط زر الفتح عن طريق فئته، دون خيار DOM باسم <bdi dir="ltr">`launcher`</bdi>. وليست حالة فتح الشريط أو إغلاقه تفضيلا محفوظا.

يستخدم الحفظ المفتاح <bdi dir="ltr">`vualtoo:configuration:v2`</bdi>. ويتم تجاهل التفضيلات القديمة للنموذج الأولي للإعدادات. يعتمد نطاق localStorage على المتصفح وأصل الصفحة، خصوصا عند فتح ملف محلي؛ وإذا رفض التخزين، تظل الإضافة قابلة للاستخدام وتبقى <bdi dir="ltr">`state.persistenceActive`</bdi> بقيمة false. ويمكن للصفحة عندئذ استخدام دالة رد النداء لتوفير تخزينها الخاص.

## طرق المثيل

| الطريقة | النتيجة |
|---|---|
| <bdi dir="ltr">`getOptions()`</bdi> | كائن جديد قابل للتحويل إلى JSON، يحتوي على الوضع واللغة والحفظ الدائم وتهيئة JSON. |
| <bdi dir="ltr">`setOptions(partial)`</bdi> | Promise؛ يتحقق من الخيارات المقدمة ثم يطبقها. وللوضع المحدد صراحة الأولوية على الوضع الموجود في التهيئة. |
| <bdi dir="ltr">`getConfiguration()`</bdi> | سلسلة JSON للتهيئة. |
| <bdi dir="ltr">`applyConfiguration(jsonOrObject)`</bdi> | Promise؛ يتحقق من الحقول المقدمة ثم يدمجها. ويمكنه تغيير الوضع إذا كان موجودا في التهيئة. |
| <bdi dir="ltr">`open()`</bdi> / <bdi dir="ltr">`close()`</bdi> | يفتح الشريط أو يغلقه. |
| <bdi dir="ltr">`state`</bdi> | الحالة الفعلية للمحرك، وحالة الفتح، واللغة، والبيانات الوصفية للحزمة، و<bdi dir="ltr">`persistenceActive`</bdi>، والخيارات القابلة للتصدير. |
| <bdi dir="ltr">`destroy()`</bdi> | يزيل المحرك والأزرار المدرجة وأدوات التشخيص؛ ويعيد حاويات أزرار الفتح إلى حالتها الأصلية. ويظل مدمج الإضافة مسؤولا عن حاوياته ونافذته. |

أمثلة:

<div dir="ltr">

```js
const current = accessibility.getOptions();
await accessibility.setOptions({ language: 'de', persistence: true });
await accessibility.applyConfiguration({ zoom: 2, contrast: 'medium', imageMode: 1 });
const json = accessibility.getConfiguration();
await accessibility.applyConfiguration(json);
```

</div>

تحتوي أخطاء التحقق على <bdi dir="ltr">`code`</bdi> ثابت، وعلى <bdi dir="ltr">`field`</bdi> عند الحاجة. وتنتج <bdi dir="ltr">`Vualtoo.formatError(language, error)`</bdi> الرسالة المترجمة. لا يغير رفض التحقق بعض الخيارات دون غيرها. ويوفر حدثا المستند <bdi dir="ltr">`vualtoo-change`</bdi> و<bdi dir="ltr">`vualtoo-options`</bdi>، على الترتيب، الحالة الفعلية والخيارات داخل <bdi dir="ltr">`detail`</bdi>.

## تهيئة JSON

المخطط العام هو <bdi dir="ltr">`VUALTOO_CONFIGURATION_V1`</bdi> مع <bdi dir="ltr">`schemaVersion: 1`</bdi>. تبقى أسماء المفاتيح والقيم التقنية ثابتة بين اللغات.

| الحقول | القيم |
|---|---|
| <bdi dir="ltr">`mode`</bdi> | <bdi dir="ltr">`light`</bdi> / <bdi dir="ltr">`full`</bdi> |
| <bdi dir="ltr">`enabled`</bdi> | قيمة منطقية للتشغيل والإيقاف On/Off |
| <bdi dir="ltr">`barStyle`</bdi> | <bdi dir="ltr">`0`</bdi> و<bdi dir="ltr">`1`</bdi> و<bdi dir="ltr">`2`</bdi> |
| <bdi dir="ltr">`zoom`</bdi> | عدد صحيح؛ النطاق الفعلي في Light: من −1 إلى 5، وفي Full: من −2 إلى 4 |
| <bdi dir="ltr">`contrast`</bdi> | <bdi dir="ltr">`normal`</bdi> و<bdi dir="ltr">`light`</bdi> و<bdi dir="ltr">`medium`</bdi> و<bdi dir="ltr">`dark`</bdi> |
| <bdi dir="ltr">`imageMode`</bdi> | <bdi dir="ltr">`0`</bdi> صور عادية، و<bdi dir="ltr">`1`</bdi> إطار، و<bdi dir="ltr">`2`</bdi> مرشح خفيف |
| <bdi dir="ltr">`line`</bdi>, <bdi dir="ltr">`uppercase`</bdi>, <bdi dir="ltr">`ruler`</bdi>, <bdi dir="ltr">`zebra`</bdi> | قيم منطقية مشتركة بين الوضعين |
| <bdi dir="ltr">`bold`</bdi>, <bdi dir="ltr">`font`</bdi>, <bdi dir="ltr">`mask`</bdi>, <bdi dir="ltr">`column`</bdi>, <bdi dir="ltr">`focus`</bdi>, <bdi dir="ltr">`scrollbar`</bdi>, <bdi dir="ltr">`loupe`</bdi> | تفضيلات Full؛ بلا أثر في Light، لكنها تحفظ للعودة إلى Full |
| <bdi dir="ltr">`tab`</bdi> | <bdi dir="ltr">`texte`</bdi> و<bdi dir="ltr">`affichage`</bdi> و<bdi dir="ltr">`lecture`</bdi> و<bdi dir="ltr">`navigation`</bdi> و<bdi dir="ltr">`outils`</bdi>؛ علامة تبويب Full المحفوظة |
| <bdi dir="ltr">`rulerThickness`</bdi>, <bdi dir="ltr">`rulerColor`</bdi> | فهارس صحيحة من <bdi dir="ltr">`0`</bdi> إلى <bdi dir="ltr">`3`</bdi>، مشتركة بين Full وLight. يحتفظ مستوى السمك الثاني بمسطرة كل وضع الأصلية. |
| <bdi dir="ltr">`maskHeight`</bdi>, <bdi dir="ltr">`maskColor`</bdi> | فهارس صحيحة من <bdi dir="ltr">`0`</bdi> إلى <bdi dir="ltr">`3`</bdi>. تؤثر في Full فقط؛ وتحفظ عند الانتقال إلى Light. يخص اللون النافذة الوسطى، دون تغيير الطبقة الخارجية المعتمة. |

تحتفظ التهيئة المستوردة مع <bdi dir="ltr">`column: true`</bdi> بهذا الاختيار أثناء إغلاق الشريط؛ وتفعل «أعمدة» عند فتحه. تعرض <bdi dir="ltr">`state`</bdi> الأثر الحالي، بينما يحتفظ JSON بالاختيار المنتظر. وتظل قواعد المحرك سارية: فلا تعمل العدسة المكبرة مثلا عندما تكون وسائل المساعدة معطلة. ويمحو «إعادة الضبط» واختصار إعادة الضبط أيضا تفضيلات Full المحفوظة أثناء استخدام Light.

يوفر كل إعداد من إعدادات القراءة أربعة مستويات. القيم الأولية هي <bdi dir="ltr">`rulerThickness: 1`</bdi> و<bdi dir="ltr">`rulerColor: 1`</bdi> و<bdi dir="ltr">`maskHeight: 1`</bdi> و<bdi dir="ltr">`maskColor: 0`</bdi>. وتظل تهيئة الدفعة الأولى مقبولة؛ وتتلقى الإعدادات الغائبة هذه القيم الأولية. تصدر هذه الإعدادات ويعاد تمريرها في JSON نفسه مع التفضيلات الأخرى. ويظل الخيار <bdi dir="ltr">`persistence`</bdi> هو المتحكم في الحفظ الدائم.

يظهر زر الإعدادات على أمر «مسطرة القراءة»، وعلى «قناع القراءة» في Full، فقط عندما تكون وسيلة المساعدة مفعلة. تبقى النافذة المنبثقة ضمن ارتفاع الشريط وتجعل أوامره الأخرى غير متاحة. ويطبق شريطا التمرير الاختيار فورا. يعيد «إغلاق» أو Escape التركيز إلى زر الإعدادات دون تعطيل وسيلة المساعدة. ويحتفظ «إعادة الضبط» بهذه التفضيلات الشخصية؛ ويظل تحريك وسائل المساعدة بالأسهم متاحا كما كان.

يمكن الاطلاع على قائمة اختصارات الشريط النشط في علامة التبويب **الاختصارات** بنافذة المساعدة. انظر [جدول الأوامر](SHORTCUTS.md).

## التكامل وأدوات التشخيص

احتفظ بكائن Promise الذي تعيده <bdi dir="ltr">`Vualtoo.createVualtoo`</bdi>، ثم بمثيلها، كما في <bdi dir="ltr">`exemple.html`</bdi>. يمكنك اختيار متغيرك الخاص (<bdi dir="ltr">`window.vualtoo`</bdi> في هذا المثال). وأي نافذة إعدادات خاصة بالموقع تستخدم API نفسها؛ فلا يلزمها الاحتفاظ بحالة تهيئة ثانية.

في نسخة العمل UWT فقط، يسمى المثيل <bdi dir="ltr">`window.UWT_VUALTOO`</bdi>. وتحتوي نافذة إعداداته على حقول JSON قابلة للتحرير، مع تطبيق صريح للتغييرات. ولا يلزم UWT لدمج الإضافة في موقعك.

لا تحتوي النافذة على أزرار تشخيص أو منطقة نتائج. يجب فتح الشريط لتشغيل أوامر وحدة التحكم التالية:

<div dir="ltr">

```js
VUALTOO_ARIA_Diag();                 // التطوير والإنتاج
await VUALTOO_TEST.runActive();      // التطوير والإنتاج
await VUALTOO_TEST.audit();          // فحص غير نشط، في الحزمتين
await VUALTOO_TEST.copyReport();     // نسخ آخر تقرير نشط بصيغة Markdown
```

</div>

يحتفظ تشخيص ARIA بالمحلل الأصلي لمرجع Watoo، مع جرد HTML بدلا من قائمة حقول WebDev. وتتيح نافذة تقريره النسخ بصيغة Markdown. ويحتفظ التشخيص الذاتي بعائلات الاختبارات النشطة الأصلية السبع: ARIA والأنماط وFull وLight والصور وتتبع خلايا الجدول وإعادة الضبط. ويعيد الحالة الأولية، ويعلق الكتابة في التخزين الدائم ودوال رد النداء الخاصة بالتهيئة أثناء تنفيذه. وتظل الأسطر الموسومة بـ <bdi dir="ltr">`MAN`</bdi> فحوصا بصرية يدوية.

تغلق لوحة نسخ التشخيص الذاتي بعد تأكيد نجاح النسخ، سواء باستخدام Clipboard API أو الآلية البديلة. ويتركها الفشل متاحة لإعادة المحاولة؛ وتحتفظ <bdi dir="ltr">`VUALTOO_TEST.lastReport`</bdi> بنص Markdown. ولا يبدأ أي فحص تلقائيا عند التحميل أو عند فتح الشريط.

تعرض معلومات ARIA مرة واحدة عند أول فتح للشريط، في الحزمتين. وتعرض معلومات تشغيل التشخيص الذاتي مرة واحدة عند أول نقر على زر الفتح، في الحزمتين أيضا. ولا يمنح التشخيص شهادة بإمكانية الوصول: فمعاييره هي معايير المرجع. ويوفر قسم UWT **17 · بلا ARIA** أمثلة HTML مرجعية لملاحظة التوصيات دون تعديل الصفحة.

[تقديم الحزمة](README.md) · [التثبيت](INSTALLATION.md) · [الاختصارات](SHORTCUTS.md) · [لغات أخرى](../../README.md).

</div>

## الترخيص والكود المصدري

يُوزّع كود Vualtoo {{VERSION}} بموجب [Mozilla Public License 2.0](../../LICENSE) دون استثناءات مخصصة، مع الحفاظ على التوافق مع التراخيص الثانوية الذي تنص عليه الرخصة.

تتضمن هذه الحزمة [الكود المصدري القابل للتعديل وتعليمات البناء](../../source/README.md)، ويرافق التوزيعين أرشيف مستقل للمصادر. عند إعادة التوزيع، احتفظ بإشعارات الترخيص وأتح الوصول إلى المصادر المطابقة تمامًا للحزمة الموزعة، بما في ذلك النسخ المصغّرة.

أيقونة العين من Health Icons مرخصة بموجب CC0-1.0، وتحتفظ jQuery بترخيص MIT في المثال الذي يستخدمها. راجع [إشعارات المكونات الخارجية](../../THIRD_PARTY_NOTICES.md). لا تشمل MPL تلقائيًا الاسم أو الشعار أو المحتوى التحريري للموقع.

## اختيار Auto: Full أو Light

يمكن للمطوّر طلب `mode: "auto"`. تُحفظ معايير Vualtoo وأوزانها: عدد العناصر والجداول والخلايا، والعلامات البنيوية، وتجاوز الأبعاد، والأنماط المضمنة، وعمق التداخل ووقت فحص DOM. يختار التقييم Light عند 70 نقطة أو أكثر، وإلا يختار Full. يفحص حتى 1800 عنصر ويقرأ التخطيط لأول 900 عنصر. لا يعتمد فقط على عرض الشاشة ولا يمنح شهادة لإمكانية الوصول.

مع `persistence: true` تُحفظ النتيجة لكل مضيف ومسار مدة 30 يومًا تحت `VUALTOO_MODE_PAGE::…`. مع `persistence: false` لا تُقرأ هذه الذاكرة ولا تُكتب. يبقى التقييم متاحًا دون تخزين.

تعيد `getResolvedMode()` القيمة `full` أو `light`، وتعيد `getDetectionDetails()` العدادات والنقاط والاختيار. تحمل النتائج المحفوظة `fromStorage`. تحتفظ `getOptions().mode` بالسياسة المطلوبة (`auto`)، بينما يصف `state.mode` وJSON الشريط المختار فعليًا. تمسح `forgetPageMode()` نتيجة هذه الصفحة فقط؛ ثم يعيد `setMode("auto")` التقييم.

```js
const tools = await Vualtoo.createVualtoo({ mode: 'auto', persistence: true });
console.log(tools.getResolvedMode(), tools.getDetectionDetails());
```

لا يحتاج الإنشاء الأول بوضع Auto إلى نقل إضافي للمحتوى. تتطلب إعادة التقييم عبر `setMode("auto")` الدالة `Element.moveBefore` للحفاظ على التركيز وحالة المستندات المضمنة. عند غيابها يُرفض الطلب قبل أي تغيير بالرمز `VUALTOO_AUTO_REEVALUATION_UNSUPPORTED`، وتبقى الأوضاع المباشرة متاحة.
