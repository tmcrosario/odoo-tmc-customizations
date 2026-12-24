// Explicit edge: load the switcher first so its registration exists
import "@web/webclient/switch_company_menu/switch_company_menu";
import {registry} from "@web/core/registry";

// 19.0 shows the switcher even with a single company, as a disabled button
// holding the company name. There is only one company here.
registry.category("systray").remove("SwitchCompanyMenu");
