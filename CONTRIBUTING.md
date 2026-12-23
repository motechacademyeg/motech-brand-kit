# المساهمة · Contributing

- بلاغ: اكتب اللونين اللي حسبتهم والنسبة اللي ظهرت والنسبة الصح.
- التوليد والتباين في `brand.js`؛ أي تغيير لازم يبقى معاه اختبار، وأي تغيير في معادلة التباين لازم يتحقق
  بمعادلة WCAG مكتوبة بالإيد.
- شغّل `node --test` قبل أي Pull Request.
- مفيش مكتبات خارجية ولا خطوة بناء.

- Bug report: include the two colours, the ratio you got, and the correct ratio.
- Generation and contrast live in `brand.js`; every change needs a test, and any change to the contrast formula
  must be checked against the WCAG formula written out by hand.
- Run `node --test` before a pull request.
- No external dependencies, no build step.
