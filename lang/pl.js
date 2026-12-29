export default {
	"components.alert.close": "Zamknij alert",
	"components.backdrop-loading.loadingAnnouncement": "Wczytywanie.",
	"components.backdrop-loading.loadingCompleteAnnouncement": "Wczytywanie zakończone.",
	"components.backdrop-stale-overlay.message": "Te dane są nieaktualne.",
	"components.breadcrumbs.breadcrumb": "Menu okruszkowe",
	"components.button-add.addItem": "Dodaj element",
	"components.button-copy.copied": "Skopiowano!",
	"components.button-copy.error": "Kopiowanie nie powiodło się. Spróbuj ponownie lub spróbuj wykonać kopię ręcznie.",
	"components.button-split.otherOptions": "Inne opcje",
	"components.calendar.hasEvents": "Zawiera wydarzenia.",
	"components.calendar.notSelected": "Nie wybrano.",
	"components.calendar.selected": "Wybrano.",
	"components.calendar.show": "Pokaż {month}",
	"components.char-selector.activities": "Aktywności",
	"components.char-selector.animalsNature": "Zwierzęta i przyroda",
	"components.char-selector.flags": "Flagi",
	"components.char-selector.foodDrink": "Żywność i napoje",
	"components.char-selector.objects": "Obiekty",
	"components.char-selector.peopleBody": "Osoby i ciało",
	"components.char-selector.recentlyUsed": "Ostatnio używane",
	"components.char-selector.smileysEmotion": "Buźki i emocje",
	"components.char-selector.symbols": "Symbole",
	"components.char-selector.travelPlaces": "Podróże i miejsca",
	"components.count-badge.plus": "{number}+",
	"components.dialog.close": "Zamknij to okno dialogowe",
	"components.dialog.critical": "Krytyczne!",
	"components.dropdown.close": "Zamknij",
	"components.filter.activeFilters": "Aktywne filtry:",
	"components.filter.additionalContentTooltip": "Użyj <b>klawiszy strzałek w lewo/w prawo</b>, aby przesunąć fokus wewnątrz tego elementu listy.",
	"components.filter.clear": "Wyczyść",
	"components.filter.clearAll": "Wyczyść wszystko",
	"components.filter.clearAllAnnounce": "Czyszczenie wszystkich filtrów",
	"components.filter.clearAllAnnounceOverride": "Usuwanie wszystkich filtrów dla: {filterText}",
	"components.filter.clearAllDescription": "Wyczyść wszystkie filtry",
	"components.filter.clearAllDescriptionOverride": "Wyczyść wszystkie filtry dla: {filterText}",
	"components.filter.clearAnnounce": "Czyszczenie filtrów dla: {filterName}",
	"components.filter.clearDescription": "Wyczyść filtry dla: {filterName}",
	"components.filter.filterCountDescription":
		`{number, plural,
			=0 {Brak zastosowanych filtrów.}
			one {Zastosowano {number} filtr.}
			few {Zastosowano {number} filtry.}
			many {Zastosowano {number} filtrów.}
			other {Zastosowano {number} filtrów.}
		}`,
	"components.filter.filters": "Filtry",
	"components.filter.loading": "Wczytywanie filtrów",
	"components.filter.noFilters": "Brak dostępnych filtrów",
	"components.filter.searchResults":
		`{number, plural,
			=0 {Brak wyników wyszukiwania}
			one {{number} wynik wyszukiwania}
			few {{number} wyniki wyszukiwania}
			many {{number} wyników wyszukiwania}
			other {{number} wyników wyszukiwania}
		}`,
	"components.filter.selectedFirstListLabel": "{headerText}. Wybrane filtry są wyświetlane jako pierwsze.",
	"components.filter.singleDimensionDescription": "Filtruj według: {filterName}",
	"components.filter-dimension-set-date-text-value.textDays":
		`{num, plural,
			=0 {Dzisiaj}
			one {Ostatni {num} dzień}
			few {Ostatnie {num} dni}
			many {Ostatnich {num} dni}
			other {Ostatnich {num} dni}
		}`,
	"components.filter-dimension-set-date-text-value.textHours":
		`{num, plural,
			=1 {Ostatnia godzina}
			few {Ostatnie {num} godziny}
			many {Ostatnich {num} godzin}
			other {Ostatnich {num} godzin}
		}`,
	"components.filter-dimension-set-date-text-value.textMonths": "Ostatnie {num} miesięcy",
	"components.filter-dimension-set-date-time-range-value.label": "{text} – rozwiń, aby wybrać daty",
	"components.filter-dimension-set-date-time-range-value.text": "Niestandardowy zakres dat",
	"components.filter-dimension-set-date-time-range-value.valueTextRange": "Od {startValue} do {endValue}",
	"components.filter-dimension-set-date-time-range-value.valueTextRangeEndOnly": "Przed {endValue}",
	"components.filter-dimension-set-date-time-range-value.valueTextRangeStartOnly": "Po {startValue}",
	"components.form-element.defaultError": "{label} jest nieprawidłowy",
	"components.form-element.defaultFieldLabel": "Pole",
	"components.form-element.input.email.typeMismatch": "E-mail jest nieprawidłowy",
	"components.form-element.input.number.rangeError":
		`{minExclusive, select,
			true {{maxExclusive, select,
				true {Liczba musi być większa niż {min} i mniejsza niż {max}.}
				other {Liczba musi być większa niż {min} i mniejsza lub równa {max}.}
			}}
			other {{maxExclusive, select,
				true {Liczba musi być większa lub równa {min} i mniejsza niż {max}.}
				other {Liczba musi być większa lub równa {min} i mniejsza lub równa {max}.}
			}}
		}`,
	"components.form-element.input.number.rangeOverflow":
		`{maxExclusive, select,
			true {Liczba musi być mniejsza niż {max}.}
			other {Liczba musi być mniejsza lub równa {max}.}
		}`,
	"components.form-element.input.number.rangeUnderflow":
		`{minExclusive, select,
			true {Liczba musi być większa niż {min}.}
			other {Liczba musi być większa lub równa {min}.}
		}`,
	"components.form-element.input.text.tooShort": "{label} musi mieć co najmniej {minlength} znaków",
	"components.form-element.input.url.typeMismatch": "Adres URL jest nieprawidłowy",
	"components.form-element.valueMissing": "Wymagany jest {label}",
	"components.form-error-summary.errorSummary":
		`{count, plural,
			one {W przesłanych danych był {count} błąd.}
			few {W przesłanych danych były {count} błędy.}
			many {W przesłanych danych było {count} błędów.}
			other {W przesłanych danych było {count} błędu.}
		}`,
	"components.form-error-summary.text": "Przełącz szczegóły błędów",
	"components.input-color.backgroundColor": "Kolor tła",
	"components.input-color.foregroundColor": "Kolor pierwszego planu",
	"components.input-color.none": "Brak",
	"components.input-date.clear": "Wyczyść",
	"components.input-date.errorMaxDateOnly": "Data musi przypadać na lub przed {maxDate}",
	"components.input-date.errorMinDateOnly": "Data musi przypadać na lub po {minDate}",
	"components.input-date.errorOutsideRange": "Data musi znajdować się pomiędzy {minDate} a {maxDate}",
	"components.input-date.now": "Teraz",
	"components.input-date.openInstructions": "Użyj formatu daty {format}. Użyj strzałki w dół lub naciśnij klawisz Enter, aby uzyskać dostęp do mini-kalendarza.",
	"components.input-date.revert": "Wartość {label} została przywrócona do poprzedniej wartości.",
	"components.input-date.today": "Dzisiaj",
	"components.input-date.useDateFormat": "Użyj formatu daty {format} .",
	"components.input-date-range.endDate": "Data zakończenia",
	"components.input-date-range.errorBadInput": "{startLabel} musi poprzedzać {endLabel}",
	"components.input-date-range.interactive-label": "Wprowadzanie zakresu dat",
	"components.input-date-range.startDate": "Data rozpoczęcia",
	"components.input-date-time.date": "Data",
	"components.input-date-time.errorMaxDateOnly": "Data musi przypadać na lub przed {maxDate}",
	"components.input-date-time.errorMinDateOnly": "Data musi przypadać na lub po {minDate}",
	"components.input-date-time.errorOutsideRange": "Data musi znajdować się pomiędzy {minDate} a {maxDate}",
	"components.input-date-time.time": "Godzina",
	"components.input-date-time-range.endDate": "Data zakończenia",
	"components.input-date-time-range.errorBadInput": "{startLabel} musi poprzedzać {endLabel}",
	"components.input-date-time-range.interactive-label": "Wprowadzanie zakresu daty i godziny",
	"components.input-date-time-range.startDate": "Data rozpoczęcia",
	"components.input-date-time-range-to.to": "do",
	"components.input-number.hintDecimalDuplicate": "W tej liczbie znajduje się już separator dziesiętny",
	"components.input-number.hintDecimalIncorrectComma": "Aby dodać liczbę dziesiętną, użyj znaku przecinka „,”",
	"components.input-number.hintDecimalIncorrectPeriod": "Aby dodać separator dziesiętny, należy użyć znaku kropki „.”",
	"components.input-number.hintInteger": "To pole akceptuje tylko wartości całkowite (bez miejsc dziesiętnych)",
	"components.input-search.clear": "Wyczyść wyszukiwanie",
	"components.input-search.defaultPlaceholder": "Wyszukaj...",
	"components.input-search.search": "Wyszukaj",
	"components.input-time-range.endTime": "Czas zakończenia",
	"components.input-time-range.errorBadInput": "{startLabel} musi poprzedzać {endLabel}",
	"components.input-time-range.startTime": "Czas rozpoczęcia",
	"components.interactive.instructions": "Naciśnij Enter, aby wejść w interakcję, Escape, aby wyjść",
	"components.link.open-in-new-window": "Otwiera się w nowym oknie.",
	"components.list.keyboard": "Użyj <b>klawiszy strzałek</b>, aby przenieść fokus wewnątrz tej listy, lub <b>klawiszy up/down</b>, aby przesunąć fokus wewnątrz tej listy, lub klawiszy up/down, aby przesunąć fokus wewnątrz tej listy, lub klawis",
	"components.list-controls.label": "Działania związane z listą",
	"components.list-item.addItem": "Dodaj element",
	"components.list-item-drag-handle.default": "Działanie zmiany kolejności elementu dla {name}",
	"components.list-item-drag-handle.keyboard": "Zmień kolejność elementu, obecna pozycja: {currentPosition} z {size}. Aby przenieść ten element, naciśnij strzałkę w górę lub w dół.",
	"components.list-item-drag-handle.side-to-side.keyboard": "Zmień kolejność elementu, bieżąca pozycja {currentPosition} na {size}. Aby przenieść ten element, naciśnij strzałki w lewo lub w prawo.",
	"components.list-item-drag-handle-tooltip.enter-desc": "Przełącz tryb zmiany kolejności za pomocą klawiatury.",
	"components.list-item-drag-handle-tooltip.enter-key": "Enter",
	"components.list-item-drag-handle-tooltip.left-right-desc": "Zmień poziom gniazdowania.",
	"components.list-item-drag-handle-tooltip.left-right-key": "Lewo/Prawo",
	"components.list-item-drag-handle-tooltip.side-to-side.left-right-desc": "Przenieś element na liście w lewo lub w prawo.",
	"components.list-item-drag-handle-tooltip.side-to-side.up-down-desc": "Przenieś element na liście w lewo lub w prawo.",
	"components.list-item-drag-handle-tooltip.title": "Sterowanie klawiaturowe służące do zmiany kolejności:",
	"components.list-item-drag-handle-tooltip.up-down-desc": "Przesuń element w górę lub w dół na liście.",
	"components.list-item-drag-handle-tooltip.up-down-key": "W górę/w dół",
	"components.menu-item-return.return": "Powrót do poprzedniego menu.",
	"components.menu-item-return.returnCurrentlyShowing": "Powrót do poprzedniego menu. Przeglądasz {menuTitle}.",
	"components.meter-mixin.commaSeperatedAria": "{term1}, {term2}",
	"components.meter-mixin.fraction": "{x}∕{y}",
	"components.meter-mixin.fractionAria": "{x} z {y}",
	"components.meter-mixin.progressIndicator": "Wskaźnik postępu",
	"components.more-less.less": "mniej",
	"components.more-less.more": "więcej",
	"components.object-property-list.item-placeholder-text": "Element zastępczy",
	"components.overflow-group.moreActions": "Więcej działań",
	"components.page.footer-region-label": "Stopka",
	"components.page.header-nav-label": "Główna",
	"components.page.side-nav-divider-label": "Separator nawigacji bocznej",
	"components.page.side-nav-label": "Strona boczna",
	"components.page.side-nav-scrim": "Główna zawartość jest obecnie ukryta przez boczny panel nawigacyjny. Zamknij panel, aby uzyskać dostęp.",
	"components.page.supporting-divider-label": "Separator panelu pomocniczego",
	"components.page.supporting-label": "Pomocniczy",
	"components.page.supporting-scrim": "Główna zawartość jest obecnie ukryta przez Panel pomocniczy. Zamknij panel, aby uzyskać dostęp.",
	"components.pageable.info":
		`{count, plural,
			one {{countFormatted} element}
			few {{countFormatted} elementy}
			many {{countFormatted} elementów}
			other {{countFormatted} elementów}
		}`,
	"components.pageable.info-with-total":
		`{totalCount, plural,
			one {{countFormatted} z {totalCountFormatted} elementu}
			few {{countFormatted} z {totalCountFormatted} elementów}
			many {{countFormatted} z {totalCountFormatted} elementów}
			other {{countFormatted} z {totalCountFormatted} elementów}
		}`,
	"components.pager-load-more.action": "Wczytaj więcej",
	"components.pager-load-more.action-with-page-size": "Wczytaj {count} więcej",
	"components.pager-load-more.status-loading": "Wczytywanie większej liczby elementów",
	"components.scroll-wrapper.scroll-left": "Przewiń w lewo",
	"components.scroll-wrapper.scroll-right": "Przewiń w prawo",
	"components.selection.action-max-hint":
		`{count, plural,
			one {Wyłączone, gdy wybrano więcej niż {countFormatted} element}
			few {Wyłączone, gdy wybrano więcej niż {countFormatted} elementy}
			many {Wyłączone, gdy wybrano więcej niż {countFormatted} elementów}
			other {Wyłączone, gdy wybrano więcej niż {countFormatted} elementu}
		}`,
	"components.selection.action-required-hint": "Wybierz element, aby wykonać to działanie",
	"components.selection.select-all": "Zaznacz wszystko",
	"components.selection.select-all-items":
		`{count, plural,
			one {Wybierz element}
			few {Wybierz wszystkie {countFormatted} elementy}
			many {Wybierz wszystkich {countFormatted} elementów}
			other {Wybierz wszystkich {countFormatted} elementów}
		}`,
	"components.selection.selected": "Liczba wybranych opcji: {count}",
	"components.selection.selected-plus": "Wybrano opcję {count}+",
	"components.selection-controls.label": "Działania związane z wyborem",
	"components.skip-nav.skipToMainContent": "przejdź do głównej treści",
	"components.sort.label": "Sortuj",
	"components.sort.text": "Sortowanie: {selectedItemText}",
	"components.switch.conditions": "Warunki muszą być spełnione",
	"components.switch.hidden": "Ukryte",
	"components.switch.visible": "Widoczne",
	"components.switch.visibleWithPeriod": "Widoczna.",
	"components.table-col-sort-button.addSortOrder": "Wybierz aby dodać kolejność sortowania",
	"components.table-col-sort-button.changeSortOrder": "Wybierz aby zmienić kolejność sortowania",
	"components.table-col-sort-button.title":
		`{sourceType, select,
			dates {{direction, select,
				desc {Posortowane od nowego do starego}
				other {Posortowane od starego do nowego}
			}}
			numbers {{direction, select,
				desc {Posortowane od najwyższego do najniższego}
				other {Posortowane od niskiego do wysokiego}
			}}
			words {{direction, select,
				desc {Posortowane od Z do A}
				other {Posortowane od A do Z}
			}}
			value {Posortowano {selectedMenuItemText}}
			other {{direction, select,
				desc {Posortowane malejąco}
				other {Posortowane rosnąco}
			}}
		}`,
	"components.table-controls.label": "Działania związane z tabelą",
	"components.tabs.next": "Przewiń do przodu",
	"components.tabs.previous": "Przewiń do tyłu",
	"components.tag-list.clear": "Kliknij, naciśnij klawisz Backspace lub naciśnij klawisz Delete, aby usunąć element {value}",
	"components.tag-list.clear-all": "Wyczyść wszystko",
	"components.tag-list.cleared-all": "Usunięto wszystkie elementy listy tagów",
	"components.tag-list.cleared-item": "Usunięto pozycję listy tagów {value}",
	"components.tag-list.interactive-label": "Lista tagów, liczba elementów: {count}",
	"components.tag-list.num-hidden": "jeszcze {count}",
	"components.tag-list.role-description":
		`{count, plural,
			=0 {Lista tagów, która zawiera 0 elementów}
			one {Lista tagów, która zawiera {count} element}
			few {Lista tagów, która zawiera {count} elementy}
			many {Lista tagów, która zawiera {count} elementów}
			other {Lista tagów, która zawiera {count} elementów}
		}`,
	"components.tag-list.show-less": "Pokaż mniej",
	"components.tag-list.show-more-description": "Wybierz aby pokazać ukryte elementy listy tagów",
	"components.tag-list-item.role-description": "Tag",
	"components.tag-list-item.tooltip-arrow-keys": "Klawisze strzałek",
	"components.tag-list-item.tooltip-arrow-keys-desc": "Poruszanie się między tagami",
	"components.tag-list-item.tooltip-delete-key": "Backspace/Usuń",
	"components.tag-list-item.tooltip-delete-key-desc": "Usuń wyróżnioną etykietę",
	"components.tag-list-item.tooltip-title": "Sterowanie klawiaturą",
	"components.view-switcher.role-description":
		`{count, plural,
			=0 {Przełącznik widoków, który zawiera 0 elementów}
			one {Przełącznik widoków, który zawiera {count} element}
			few {Przełącznik widoków, który zawiera {count} elementy}
			many {Przełącznik widoków, który zawiera {count} elementów}
			other {Przełącznik widoków, który zawiera {count} elementów}
		}`,
	"templates.primary-secondary.divider": "Separator panelu dodatkowego",
	"templates.primary-secondary.secondary-panel": "Panel dodatkowy"
};
