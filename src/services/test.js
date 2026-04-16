import { getMonth, getYear } from "date-fns";
import { useUser } from "../features/authentication/useUser";
import { months } from "../utils/dateHelpers";
import supabase from "./supabase";
import JSONExample from "../styles/JSONexmaple.json";

import { createJson } from "./createJSON";
