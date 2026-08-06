import { ElementType } from "react";
import { Page } from "./page";

export interface NavItem {
  id: Page;
  label: string;
  icon: ElementType;
}