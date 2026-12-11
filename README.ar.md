# Vualtoo

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [العربية](README.ar.md)

أدوات للقراءة والراحة البصرية في مواقع الويب، يشرف عليها **Heirema**. يوفر شريطا JavaScript، **Full** و**Light**، أدوات مساعدة للقراءة وإعدادات للعرض وتحكماً بلوحة المفاتيح بالعربية والإنجليزية والفرنسية والألمانية والإسبانية.

**[التقديم والعرض التوضيحي](https://vualtoo.com/ar/)** · **[تجربة Vualtoo](https://vualtoo.com/ar/essayer)** · **[التثبيت](https://vualtoo.com/ar/installer)**

## تنزيل الإصدار 0.4.6

- **[حزمة الإنتاج ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-production.zip)**: JavaScript مصغّر وجاهز للمواقع.
- **[حزمة التطوير ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-development.zip)**: JavaScript مقروء بالوظائف نفسها.
- [الشيفرة المصدرية المطابقة](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-source.zip) · [الإصدار وبصمات التحقق](https://github.com/Heirema/Vualtoo/releases/tag/v0.4.6).

فكّ ضغط الحزمة كاملة وافتح `exemple.html`. لا تحتاج إلى Node.js أو إطار عمل أو حساب أو خدمة خارجية. تتضمن كل حزمة الوضعين والتوثيق باللغات الخمس والأمثلة والتراخيص والشيفرة المصدرية المطابقة. الإصدار الرسمي مجاني.

يمكن أيضاً استخدام **Code → Download ZIP** لتنزيل هذا المستودع ثم فتح `exemple.html`؛ فالملفات المبنية موجودة في `dist/`.

## الدمج والمساهمة

راجع [التثبيت](documentation/ar/INSTALLATION.md) و[واجهة API](documentation/ar/API.md) و[الاختصارات](documentation/ar/SHORTCUTS.md) و[الأمثلة](examples/README.md). إضافات المتصفحات وWordPress مخطط لها وليست ضمن إصدار JavaScript هذا. يكمّل Vualtoo التصميم الميسّر للموقع ولا يمنح شهادة مطابقة لمعايير WCAG.

للبناء باستخدام Node.js 22 أو أحدث وnpm: نفّذ `npm ci` ثم `npm run build` و`npm test`. ينشئ `npm run package` حزمتَي التثبيت وأرشيف المصدر. هذا المستودع هو المرجع الرسمي للشيفرة والمساهمات والمشكلات والإصدارات. راجع [CONTRIBUTING.md](CONTRIBUTING.md).

## الترخيص

الشيفرة تحت [MPL 2.0](LICENSE) غير المعدّل، مع التوافق القياسي مع التراخيص الثانوية. يبقى رسم العين من Health Icons تحت CC0-1.0، ومثال jQuery الاختياري تحت MIT. راجع [إشعارات الأطراف الثالثة](THIRD_PARTY_NOTICES.md). لا يمتد ترخيص الشيفرة تلقائياً إلى المحتوى التحريري للموقع أو اسم Vualtoo أو هويته.

للتواصل: [contact@vualtoo.com](mailto:contact@vualtoo.com) · [ORCID الخاص بـ Heirema](https://orcid.org/0009-0003-1154-7634)

## اختيار Auto: Full أو Light

يتوفر خيار المطوّر **Auto**: يعيد `mode: "auto"` تقييم Vualtoo لاختيار Full أو Light للصفحة. راجع الفحص والتخزين والطرق في [API.md](documentation/ar/API.md).
