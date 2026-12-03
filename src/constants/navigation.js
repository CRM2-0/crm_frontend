import overviewIcon from "../assets/icons/overview.svg";
import overviewWhiteIcon from "../assets/icons/overview_white.svg";
import leadIcon from "../assets/icons/Vector (4).svg";
import salesIcon from "../assets/icons/Vector (7).svg";
import customer360Icon from "../assets/icons/Group 161735.svg";
import collectionIcon from "../assets/icons/Vector (5).svg";
import serviceIcon from "../assets/icons/Vector (6).svg";
import renewalIcon from "../assets/icons/Group.svg";

export const navigationItems = [
  {
    label: "Overview",
    path: "/",
    icon: overviewWhiteIcon,
  },
  { label: "Lead & Enquiry", path: "/leads", icon: leadIcon },
  { label: "Sales & Follow-up", path: "/sales", icon: salesIcon },
  { label: "Customer 360° View", path: "/customer-360", icon: customer360Icon },
  { label: "Collection & Arrears", path: "/collections", icon: collectionIcon },
  { label: "Service & Complaints", path: "/service", icon: serviceIcon },
  { label: "Renewal & Retention", path: "/renewals", icon: renewalIcon },
];
