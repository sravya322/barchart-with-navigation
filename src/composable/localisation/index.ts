import { ref } from "vue";

import {CoppiLocales, CoppiLocalesType} from "../../constants";
import { CTableMessages } from "../../components/CTable/CTableMessages";
import { CDropdownMessages } from "../../components/CDropdown/CDropdownMessages";
import { CCarouselMessages } from "../../components/CCarousel/CCarouselMessages";
import { CColorPickerMessages } from "../../components/CColorPicker/CColorPickerMessages";
import { NavBottomMessages } from "../../components/NavBottom/NavBottomMessages";

export const CCopyToClipboardMessages = {
    [CoppiLocales.cs]: {
        "CCopyToClipboard.onHover": "Klikněte pro kopírování",
    },
    [CoppiLocales.da]: {
        "CCopyToClipboard.onHover": "Klik for at kopiere",
    },
    [CoppiLocales.no]: {
        "CCopyToClipboard.onHover": "Klikk for å kopiere",
    },
    [CoppiLocales.it]: {
        "CCopyToClipboard.onHover": "Clicca per copiare",
    },
    [CoppiLocales.fi]: {
        "CCopyToClipboard.onHover": "Napsauta kopioidaksesi",
    },
    [CoppiLocales.en]: {
        "CCopyToClipboard.onHover": "Click to copy",
    },
    [CoppiLocales.de]: {
        "CCopyToClipboard.onHover": "Zum Kopieren klicken",
    },
    [CoppiLocales.es]: {
        "CCopyToClipboard.onHover": "Haga clic para copiar",
    },
    [CoppiLocales.fr]: {
        "CCopyToClipboard.onHover": "Cliquez pour copier",
    },
    [CoppiLocales.sv]: {
        "CCopyToClipboard.onHover": "Klicka för att kopiera",
    },
};

export const CDatePickerMessages = {
    [CoppiLocales.cs]: {
        "CDatePicker.tomorrow": "zítra",
        "CDatePicker.nextWeek": "příští týden",
        "CDatePicker.nextMonth": "příští měsíc",
    },
    [CoppiLocales.da]: {
        "CDatePicker.tomorrow": "i morgen",
        "CDatePicker.nextWeek": "næste uge",
        "CDatePicker.nextMonth": "næste måned",
    },
    [CoppiLocales.no]: {
        "CDatePicker.tomorrow": "i morgen",
        "CDatePicker.nextWeek": "neste uke",
        "CDatePicker.nextMonth": "neste måned",
    },
    [CoppiLocales.it]: {
        "CDatePicker.tomorrow": "domani",
        "CDatePicker.nextWeek": "prossima settimana",
        "CDatePicker.nextMonth": "mese prossimo",
    },
    [CoppiLocales.fi]: {
        "CDatePicker.tomorrow": "huomenna",
        "CDatePicker.nextWeek": "ensi viikko",
        "CDatePicker.nextMonth": "ensikuussa",
    },
    [CoppiLocales.en]: {
        "CDatePicker.tomorrow": "tomorrow",
        "CDatePicker.nextWeek": "next week",
        "CDatePicker.nextMonth": "next month",
    },
    [CoppiLocales.de]: {
        "CDatePicker.tomorrow": "morgen",
        "CDatePicker.nextWeek": "nächste Woche",
        "CDatePicker.nextMonth": "nächsten Monat",
    },
    [CoppiLocales.es]: {
        "CDatePicker.tomorrow": "mañana",
        "CDatePicker.nextWeek": "la próxima semana",
        "CDatePicker.nextMonth": "próximo mes",
    },
    [CoppiLocales.fr]: {
        "CDatePicker.tomorrow": "demain",
        "CDatePicker.nextWeek": "la semaine prochaine",
        "CDatePicker.nextMonth": "le mois prochain",
    },
    [CoppiLocales.sv]: {
        "CDatePicker.tomorrow": "i morgon",
        "CDatePicker.nextWeek": "nästa vecka",
        "CDatePicker.nextMonth": "nästa månad",
    },
};

export const CMultipleSearchSelectionMessages = {
    [CoppiLocales.cs]: {
        "CMultipleSearchSelection.Clear": "Vyčistit",
    },
    [CoppiLocales.da]: {
        "CMultipleSearchSelection.Clear": "Ryd",
    },
    [CoppiLocales.no]: {
        "CMultipleSearchSelection.Clear": "Tøm",
    },
    [CoppiLocales.it]: {
        "CMultipleSearchSelection.Clear": "Svuota",
    },
    [CoppiLocales.fi]: {
        "CMultipleSearchSelection.Clear": "Tyhjennä",
    },
    [CoppiLocales.en]: {
        "CMultipleSearchSelection.Clear": "Clear",
    },
    [CoppiLocales.de]: {
        "CMultipleSearchSelection.Clear": "Leeren",
    },
    [CoppiLocales.es]: {
        "CMultipleSearchSelection.Clear": "Limpiar",
    },
    [CoppiLocales.fr]: {
        "CMultipleSearchSelection.Clear": "Vider",
    },
    [CoppiLocales.sv]: {
        "CMultipleSearchSelection.Clear": "Rensa",
    },
}

let LibraryMessages:any = {};

// Runs on init to create the default language translations
for (const locale in CoppiLocales) {
    LibraryMessages[locale] = {};
    LibraryMessages[locale] = {
        ...CCopyToClipboardMessages[locale],
        ...CDatePickerMessages[locale],
        ...CTableMessages[locale],
        ...NavBottomMessages[locale],
        ...CDropdownMessages[locale],
        ...CMultipleSearchSelectionMessages[locale],
        ...CColorPickerMessages[locale],
        ...CDropdownMessages[locale],
        ...CCarouselMessages[locale],
    };
}

const activeApplicationLocale = ref(CoppiLocales.en);

export const getApplicationLocale = () => activeApplicationLocale.value;

export const setApplicationLocale = (localeToSet:CoppiLocalesType) => {
    if (CoppiLocales[localeToSet]) {
        activeApplicationLocale.value = CoppiLocales[localeToSet];
    }
};

export const setOverrideMessages = (overrides:any) => {
    LibraryMessages = Object.assign(LibraryMessages, overrides);
};

export const useAppLocalisation = (localeToTranslateTo?:CoppiLocalesType) => {
    const CTranslate = (key:string) => {
        const localeToUse = localeToTranslateTo ?? activeApplicationLocale.value;
        return LibraryMessages?.[localeToUse]?.[key] ?? key;
    };

    return { CTranslate, getApplicationLocale };
};
