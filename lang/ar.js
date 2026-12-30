export default {
	"components.alert.close": "إغلاق التنبيه",
	"components.backdrop-loading.loadingAnnouncement": "جارٍ التحميل",
	"components.backdrop-loading.loadingCompleteAnnouncement": "اكتمل التحميل.",
	"components.backdrop-stale-overlay.message": "هذه البيانات قديمة.",
	"components.breadcrumbs.breadcrumb": "مسار التنقل",
	"components.button-add.addItem": "إضافة عنصر",
	"components.button-copy.copied": "تم النسخ!",
	"components.button-copy.error": "فشل النسخ. حاول مرة أخرى، أو حاول النسخ يدويًا.",
	"components.button-split.otherOptions": "خيارات أخرى",
	"components.calendar.hasEvents": "يحتوي على أحداث.",
	"components.calendar.notSelected": "لم يتم التحديد.",
	"components.calendar.selected": "تم التحديد.",
	"components.calendar.show": "إظهار {month}",
	"components.char-selector.activities": "الأنشطة",
	"components.char-selector.animalsNature": "الحيوانات والطبيعة",
	"components.char-selector.flags": "الأعلام",
	"components.char-selector.foodDrink": "المأكولات والمشروبات",
	"components.char-selector.objects": "العناصر",
	"components.char-selector.peopleBody": "الأشخاص والهيئة",
	"components.char-selector.recentlyUsed": "تم الاستخدام مؤخرًا",
	"components.char-selector.smileysEmotion": "الابتسامات والعواطف",
	"components.char-selector.symbols": "الرموز",
	"components.char-selector.travelPlaces": "السفر والأماكن",
	"components.count-badge.plus": "{number}+",
	"components.dialog.close": "إغلاق مربع الحوار هذا",
	"components.dialog.critical": "مهم!",
	"components.dropdown.close": "إغلاق",
	"components.filter.activeFilters": "عوامل تصفية نشطة:",
	"components.filter.additionalContentTooltip": "استخدم <b>مفتاحَي الأسهم لليسار/اليمين</b> لنقل التركيز داخل عنصر القائمة هذا",
	"components.filter.clear": "مسح",
	"components.filter.clearAll": "مسح الكل",
	"components.filter.clearAllAnnounce": "جارٍ مسح كل عوامل التصفية",
	"components.filter.clearAllAnnounceOverride": "جارٍ مسح كل عوامل التصفية لـ: {filterText}",
	"components.filter.clearAllDescription": "مسح كل عوامل التصفية",
	"components.filter.clearAllDescriptionOverride": "مسح كل عوامل التصفية لـ: {filterText}",
	"components.filter.clearAnnounce": "جارٍ مسح عوامل التصفية لـ: {filterName}",
	"components.filter.clearDescription": "مسح عوامل التصفية لـ: {filterName}",
	"components.filter.filterCountDescription":
		`{number, plural,
			=0 {لم يتم تطبيق أي عوامل تصفية.}
			one {تم تطبيق {number} عامل تصفية.}
			other {تم تطبيق {number} من عوامل التصفية.}
		}`,
	"components.filter.filters": "عوامل التصفية",
	"components.filter.loading": "يتم تحميل عوامل التصفية",
	"components.filter.noFilters": "ما من عوامل تصفية متوفرة",
	"components.filter.searchResults":
		`{number, plural,
			=0 {لا توجد نتائج بحث}
			one {{number} نتيجة بحث}
			other {{number} من نتائج البحث}
		}`,
	"components.filter.selectedFirstListLabel": "{headerText}. تظهر عوامل التصفية المحددة أولاً.",
	"components.filter.singleDimensionDescription": "التصفية حسب: {filterName}",
	"components.filter-dimension-set-date-text-value.textDays":
		`{num, plural,
			=0 {اليوم}
			one {آخر {num} يوم}
			other {آخر {num} من الأيام}
		}`,
	"components.filter-dimension-set-date-text-value.textHours":
		`{num, plural,
			=1 {آخر ساعة}
			other {آخر {num} من الساعات}
		}`,
	"components.filter-dimension-set-date-text-value.textMonths": "آخر {num} من الأشهر",
	"components.filter-dimension-set-date-time-range-value.label": "{text}، التوسيع لاختيار التواريخ",
	"components.filter-dimension-set-date-time-range-value.text": "نطاق التاريخ المخصص",
	"components.filter-dimension-set-date-time-range-value.valueTextRange": "{startValue} إلى {endValue}",
	"components.filter-dimension-set-date-time-range-value.valueTextRangeEndOnly": "قبل {endValue}",
	"components.filter-dimension-set-date-time-range-value.valueTextRangeStartOnly": "بعد {startValue}",
	"components.form-element.defaultError": "{label} غير صالحة",
	"components.form-element.defaultFieldLabel": "الحقل",
	"components.form-element.input.email.typeMismatch": "البريد الإلكتروني غير صالح",
	"components.form-element.input.number.rangeError":
		`{minExclusive, select,
			true {{maxExclusive, select,
				true {يجب أن يكون الرقم أكبر من {min} وأقل من {max}.}
				other {يجب أن يكون الرقم أكبر من {min} وأقل من أو مساويًا لـ {max}.}
			}}
			other {{maxExclusive, select,
				true {يجب أن يكون الرقم أكبر من أو مساويًا لـ {min} وأقل من {max}.}
				other {يجب أن يكون الرقم أكبر من أو مساويًا لـ {min} وأقل من أو مساويًا لـ {max}.}
			}}
		}`,
	"components.form-element.input.number.rangeOverflow":
		`{maxExclusive, select,
			true {يجب أن يكون الرقم أقل من {max}.}
			other {يجب أن يكون الرقم أقل من أو مساويًا لـ {max}.}
		}`,
	"components.form-element.input.number.rangeUnderflow":
		`{minExclusive, select,
			true {يجب أن يكون الرقم أكبر من {min}.}
			other {يجب أن يكون الرقم أكبر من أو مساويًا لـ {min}.}
		}`,
	"components.form-element.input.text.tooShort": "يجب أن تتألف التسمية {label} من {minlength} من الأحرف على الأقل",
	"components.form-element.input.url.typeMismatch": "عنوان URL غير صالح",
	"components.form-element.valueMissing": "{label} مطلوبة",
	"components.form-error-summary.errorSummary":
		`{count, plural,
			one {تم العثور على {count} خطأ في المعلومات التي أرسلتها}
			other {تم العثور على {count} من الأخطاء في المعلومات التي أرسلتها}
		}`,
	"components.form-error-summary.text": "تبديل تفاصيل الخطأ",
	"components.input-color.backgroundColor": "لون الخلفية",
	"components.input-color.foregroundColor": "لون المقدمة",
	"components.input-color.none": "لا شيء",
	"components.input-date.clear": "مسح",
	"components.input-date.errorMaxDateOnly": "يجب أن يكون التاريخ في {maxDate} أو قبله",
	"components.input-date.errorMinDateOnly": "يجب أن يكون التاريخ في {minDate} أو بعده",
	"components.input-date.errorOutsideRange": "يجب أن يكون التاريخ بين {minDate} و{maxDate}",
	"components.input-date.now": "الآن",
	"components.input-date.openInstructions": "استخدم تنسيق التاريخ {format}. اضغط على السهم للأسفل أو اضغط على إدخال/enter للوصول إلى التقويم المصغر.",
	"components.input-date.revert": "تمت إعادة {label} إلى القيمة السابقة.",
	"components.input-date.today": "اليوم",
	"components.input-date.useDateFormat": "استخدم تنسيق التاريخ {format}.",
	"components.input-date-range.endDate": "تاريخ النهاية",
	"components.input-date-range.errorBadInput": "يجب أن يكون تاريخ {startLabel} قبل {endLabel}",
	"components.input-date-range.interactive-label": "إدخال نطاق التاريخ",
	"components.input-date-range.startDate": "تاريخ البدء",
	"components.input-date-time.date": "التاريخ",
	"components.input-date-time.errorMaxDateOnly": "يجب أن يكون التاريخ في {maxDate} أو قبله",
	"components.input-date-time.errorMinDateOnly": "يجب أن يكون التاريخ في {minDate} أو بعده",
	"components.input-date-time.errorOutsideRange": "يجب أن يكون التاريخ بين {minDate} و{maxDate}",
	"components.input-date-time.time": "الوقت",
	"components.input-date-time-range.endDate": "تاريخ النهاية",
	"components.input-date-time-range.errorBadInput": "يجب أن يكون تاريخ {startLabel} قبل {endLabel}",
	"components.input-date-time-range.interactive-label": "إدخال نطاق التاريخ والوقت",
	"components.input-date-time-range.startDate": "تاريخ البدء",
	"components.input-date-time-range-to.to": "إلى",
	"components.input-number.hintDecimalDuplicate": "يوجد عدد عشري بالفعل في هذا الرقم",
	"components.input-number.hintDecimalIncorrectComma": "لإضافة عدد عشري، استخدم حرف الفاصلة ”,“",
	"components.input-number.hintDecimalIncorrectPeriod": "لإضافة علامة عشرية استخدم النقطة ”.“",
	"components.input-number.hintInteger": "يقبل هذا الحقل قيم الأعداد الصحيحة فقط (بدون أعداد عشرية)",
	"components.input-search.clear": "مسح البحث",
	"components.input-search.defaultPlaceholder": "بحث...",
	"components.input-search.search": "البحث",
	"components.input-time-range.endTime": "وقت الانتهاء",
	"components.input-time-range.errorBadInput": "يجب أن يكون تاريخ {startLabel} قبل {endLabel}",
	"components.input-time-range.startTime": "وقت البدء",
	"components.interactive.instructions": "اضغط على Enter للتفاعل، وEscape للخروج",
	"components.link.open-in-new-window": "يفتح في نافذة جديدة.",
	"components.list.keyboard": "استخدم <b>مفاتيح الأسهم</b> لنقل التركيز داخل هذه القائمة، أو <b>مفاتيح الصفحة لأعلى/لأسفل</b> لتحريك لأعلى أو لأسفل بمقدار 5",
	"components.list-controls.label": "إجراءات القائمة",
	"components.list-item.addItem": "إضافة عنصر",
	"components.list-item-drag-handle.default": "إعادة ترتيب إجراء المادة لـ {name}",
	"components.list-item-drag-handle.keyboard": "قم بإعادة ترتيب العنصر، الموضع الحالي {currentPosition} من {size}. لنقل هذا العنصر، اضغط على سهما لأعلى أو لأسفل.",
	"components.list-item-drag-handle.side-to-side.keyboard": "قم بإعادة ترتيب العنصر، الموضع الحالي {currentPosition} من {size}. لنقل هذا العنصر، اضغط على سهمي اليسار أو اليمين.",
	"components.list-item-drag-handle-tooltip.enter-desc": "تبديل وضع إعادة ترتيب لوحة المفاتيح.",
	"components.list-item-drag-handle-tooltip.enter-key": "إدخال",
	"components.list-item-drag-handle-tooltip.left-right-desc": "غيِّر مستوى التداخل.",
	"components.list-item-drag-handle-tooltip.left-right-key": "يسار/يمين",
	"components.list-item-drag-handle-tooltip.side-to-side.left-right-desc": "نقل العنصر إلى اليسار أو اليمين في القائمة.",
	"components.list-item-drag-handle-tooltip.side-to-side.up-down-desc": "نقل العنصر إلى اليسار أو اليمين في القائمة.",
	"components.list-item-drag-handle-tooltip.title": "عناصر التحكم بلوحة المفاتيح لإعادة الترتيب:",
	"components.list-item-drag-handle-tooltip.up-down-desc": "نقل المادة إلى الأعلى أو الأسفل في القائمة.",
	"components.list-item-drag-handle-tooltip.up-down-key": "أعلى/أسفل",
	"components.menu-item-return.return": "العودة إلى القائمة السابقة.",
	"components.menu-item-return.returnCurrentlyShowing": "العودة إلى القائمة السابقة. أنت تعرض {menuTitle}.",
	"components.meter-mixin.commaSeperatedAria": "{term1}، ‏{term2}",
	"components.meter-mixin.fraction": "{x}∕{y}",
	"components.meter-mixin.fractionAria": "{x} من {y}",
	"components.meter-mixin.progressIndicator": "مؤشر التقدم",
	"components.more-less.less": "أقل",
	"components.more-less.more": "المزيد",
	"components.object-property-list.item-placeholder-text": "عنصر نائب",
	"components.overflow-group.moreActions": "مزيد من الإجراءات",
	"components.page.footer-region-label": "التذييل",
	"components.page.header-nav-label": "الرئيسية",
	"components.page.side-nav-divider-label": "مقسّم التنقل الجانبي",
	"components.page.side-nav-label": "جانبية",
	"components.page.side-nav-scrim": "المحتوى الرئيسي مخفي حاليًا بواسطة لوحة التنقّل الجانبية. أغلق اللوحة للوصول.",
	"components.page.supporting-divider-label": "فاصل اللوحة الداعمة",
	"components.page.supporting-label": "داعمة",
	"components.page.supporting-scrim": "المحتوى الرئيسي مخفي حاليًا بواسطة لوحة الدعم. أغلق اللوحة للوصول.",
	"components.pageable.info":
		`{count, plural,
			one {{countFormatted} مادة واحد}
			other {{countFormatted} من المواد}
		}`,
	"components.pageable.info-with-total":
		`{totalCount, plural,
			one {{countFormatted} من أصل {totalCountFormatted} مادة واحدة}
			other {{countFormatted} من أصل {totalCountFormatted} من المواد}
		}`,
	"components.pager-load-more.action": "تحميل المزيد",
	"components.pager-load-more.action-with-page-size": "تحميل {count} إضافي",
	"components.pager-load-more.status-loading": "تحميل المزيد من المواد",
	"components.scroll-wrapper.scroll-left": "مرِّر لليسار",
	"components.scroll-wrapper.scroll-right": "مرِّر لليمين",
	"components.selection.action-max-hint":
		`{count, plural,
			one {يتم التعطيل عند تحديد أكثر من {countFormatted} عنصر}
			other {يتم التعطيل عند تحديد أكثر من {countFormatted} من العناصر}
		}`,
	"components.selection.action-required-hint": "حدد عنصرًا لتنفيذ هذا الإجراء",
	"components.selection.select-all": "تحديد الكل",
	"components.selection.select-all-items":
		`{count, plural,
			=0 {تحديد جميع الـ {countFormatted} عناصر}
			=1 {اختر عنصر}
			=2 {تحديد جميع الـ {countFormatted} عنصرين}
			one {تحديد جميع الـ {countFormatted} عنصر}
			few {تحديد جميع الـ {countFormatted} عناصر}
			many {تحديد جميع الـ {countFormatted} عناصر}
			other {تحديد جميع الـ {countFormatted} عناصر}
		}`,
	"components.selection.selected": "تم تحديد {count}",
	"components.selection.selected-plus": "تم تحديد {count}+‎",
	"components.selection-controls.label": "إجراءات التحديد",
	"components.skip-nav.skipToMainContent": "تجاوز إلى المحتوى الرئيسي",
	"components.sort.label": "فرز",
	"components.sort.text": "الفرز: {selectedItemText}",
	"components.switch.conditions": "يجب استيفاء الشروط",
	"components.switch.hidden": "مخفي",
	"components.switch.visible": "مرئي",
	"components.switch.visibleWithPeriod": "مرئي.",
	"components.table-col-sort-button.addSortOrder": "التحديد لإضافة ترتيب الفرز",
	"components.table-col-sort-button.changeSortOrder": "التحديد لتغيير ترتيب الفرز",
	"components.table-col-sort-button.title":
		`{sourceType, select,
			dates {{direction, select,
				desc {الفرز من الجديد إلى القديم}
				other {الفرز من القديم إلى الجديد}
			}}
			numbers {{direction, select,
				desc {الفرز من الأعلى إلى الأدنى}
				other {الفرز من الأدنى إلى الأعلى}
			}}
			words {{direction, select,
				desc {الفرز من ي إلى أ}
				other {الفرز من أ إلى ي}
			}}
			value {تم فرز {selectedMenuItemText}}
			other {{direction, select,
				desc {الفرز تنازليًا}
				other {الفرز تصاعديًا}
			}}
		}`,
	"components.table-controls.label": "إجراءات للجدول",
	"components.tabs.next": "التمرير إلى الأمام",
	"components.tabs.previous": "التمرير إلى الخلف",
	"components.tag-list.clear": "انقر، أو اضغط على مسافة للخلف، أو اضغط على مفتاح الحذف لإزالة العنصر {value}",
	"components.tag-list.clear-all": "مسح الكل",
	"components.tag-list.cleared-all": "تمت إزالة كل عناصر قائمة العلامات",
	"components.tag-list.cleared-item": "تمت إزالة عنصر قائمة العلامات {value}",
	"components.tag-list.interactive-label": "قائمة العلامات، {count} من العناصر",
	"components.tag-list.num-hidden": "زيادة {count} إضافي",
	"components.tag-list.role-description":
		`{count, plural,
			=0 {قائمة  علامات لا تضم أي عناصر}
			one {قائمة علامات تضم {count} عنصرًا واحدًا}
			other {قائمة علامات تضم {count} من العناصر}
		}`,
	"components.tag-list.show-less": "إظهار أقل",
	"components.tag-list.show-more-description": "حدد لإظهار عناصر قائمة العلامات المخفية",
	"components.tag-list-item.role-description": "العلامة",
	"components.tag-list-item.tooltip-arrow-keys": "مفاتيح الأسهم",
	"components.tag-list-item.tooltip-arrow-keys-desc": "التنقل بين العلامات",
	"components.tag-list-item.tooltip-delete-key": "مسافة للخلف/حذف",
	"components.tag-list-item.tooltip-delete-key-desc": "حذف العلامة المركّز عليها",
	"components.tag-list-item.tooltip-title": "عناصر التحكم في لوحة المفاتيح",
	"components.view-switcher.role-description":
		`{count, plural,
			=0 {مبدّل العرض يتضمن 0 عنصر}
			=2 {مبدّل العرض يتضمن {count} عنصرين}
			one {مبدّل العرض يتضمن {count} عنصر}
			few {مبدّل العرض يتضمن {count} عناصر}
			many {مبدّل العرض يتضمن {count} عنصر}
			other {مبدّل العرض يتضمن {count} عنصر}
		}`,
	"templates.primary-secondary.divider": "فاصل اللوحة الثانوية",
	"templates.primary-secondary.secondary-panel": "اللوحة الثانوية"
};
