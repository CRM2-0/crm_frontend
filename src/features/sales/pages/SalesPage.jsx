import { useMemo, useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  Button,
  Alert,
  Chip,
  Grid2,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  InputBase,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link } from "react-router-dom";
import PageHeader from "@/components/common/PageHeader";
import MetricCard from "@/components/common/MetricCard";
import ReportPanel from "@/components/common/ReportPanel";
import { PerformanceBars } from "@/components/common/BarChart";
import TableComponent from "@/components/table/TableComponent";
import InputComponent from "@/components/form/InputComponent";
import DropDown from "@/components/form/DropDown";
import { FaHandHoldingDollar } from "react-icons/fa6";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import { selectLeadCreateError } from "../../leads/leadSlice";
import { useDispatch, useSelector } from "react-redux";
import DateComponent from "@/components/form/DateComponent";
import TextAreaComponent from "../../../components/form/TextAreaComponent";
import ButtonComponent from "@/components/form/ButtonComponent";
import CanvasserPerformance from "./CanvasserPerformance";
import CanvasserTargetChart from "./CanvasserTargetChart";
import AllBranchPerformanceChart from "./AllBranchPerformanceChart";
import SalesFilters from "./SalesFilters";
import {
  selectCustomerFilters,
  setFilters,
} from "../../customers/customerSlice";

const demoCalls = [
  {
    id: 1,
    date: "24 Nov 2026",
    time: "10:00 AM",
    customer: "S. Sumathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0002",
    phone: "+91 98765 67890",
    status: "Pending",
  },
  {
    id: 2,
    date: "24 Nov 2026",
    time: "11:30 AM",
    customer: "K. Ramesh",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-01",
    phone: "+91 98765 65432",
    status: "Completed",
  },
  {
    id: 3,
    date: "25 Nov 2026",
    time: "09:30 AM",
    customer: "A. Selvan",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0004",
    phone: "+91 98765 61234",
    status: "Pending",
  },
  {
    id: 4,
    date: "25 Nov 2026",
    time: "02:00 PM",
    customer: "P. Kumar",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-12",
    phone: "+91 98765 69876",
    status: "Pending",
  },
  {
    id: 5,
    date: "26 Nov 2026",
    time: "03:00 PM",
    customer: "R. Devi",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0018",
    phone: "+91 98765 62587",
    status: "Completed",
  },
  {
    id: 6,
    date: "26 Nov 2026",
    time: "04:15 PM",
    customer: "M. Lakshmi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2025/0021",
    phone: "+91 98765 61128",
    status: "Pending",
  },
  {
    id: 7,
    date: "27 Nov 2026",
    time: "09:00 AM",
    customer: "V. Prakash",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-08",
    phone: "+91 98765 60314",
    status: "Pending",
  },
  {
    id: 8,
    date: "27 Nov 2026",
    time: "11:00 AM",
    customer: "J. Meena",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0011",
    phone: "+91 98765 64321",
    status: "Completed",
  },
  {
    id: 9,
    date: "27 Nov 2026",
    time: "02:30 PM",
    customer: "D. Arjun",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-15",
    phone: "+91 98765 67452",
    status: "Pending",
  },
  {
    id: 10,
    date: "28 Nov 2026",
    time: "10:30 AM",
    customer: "R. Kavitha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0030",
    phone: "+91 98765 69841",
    status: "Pending",
  },
  {
    id: 11,
    date: "28 Nov 2026",
    time: "12:00 PM",
    customer: "T. Suresh",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-22",
    phone: "+91 98765 63210",
    status: "Completed",
  },
  {
    id: 12,
    date: "28 Nov 2026",
    time: "03:30 PM",
    customer: "P. Nandhini",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0014",
    phone: "+91 98765 68720",
    status: "Pending",
  },
  {
    id: 13,
    date: "29 Nov 2026",
    time: "09:45 AM",
    customer: "K. Senthil",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-04",
    phone: "+91 98765 61289",
    status: "Pending",
  },
  {
    id: 14,
    date: "29 Nov 2026",
    time: "01:15 PM",
    customer: "A. Priya",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0008",
    phone: "+91 98765 67109",
    status: "Completed",
  },
  {
    id: 15,
    date: "30 Nov 2026",
    time: "10:00 AM",
    customer: "N. Babu",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-19",
    phone: "+91 98765 63478",
    status: "Pending",
  },
  {
    id: 16,
    date: "30 Nov 2026",
    time: "02:15 PM",
    customer: "L. Geetha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0026",
    phone: "+91 98765 64930",
    status: "Pending",
  },
  {
    id: 17,
    date: "01 Dec 2026",
    time: "11:30 AM",
    customer: "C. Murugan",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-11",
    phone: "+91 98765 62217",
    status: "Completed",
  },
  {
    id: 18,
    date: "01 Dec 2026",
    time: "04:00 PM",
    customer: "S. Revathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0034",
    phone: "+91 98765 65028",
    status: "Pending",
  },
  {
    id: 19,
    date: "02 Dec 2026",
    time: "09:30 AM",
    customer: "B. Karthik",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-27",
    phone: "+91 98765 68814",
    status: "Pending",
  },
  {
    id: 20,
    date: "02 Dec 2026",
    time: "01:00 PM",
    customer: "P. Shanthi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0016",
    phone: "+91 98765 61945",
    status: "Completed",
  },
  {
    id: 1,
    date: "24 Nov 2026",
    time: "10:00 AM",
    customer: "S. Sumathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0002",
    phone: "+91 98765 67890",
    status: "Pending",
  },
  {
    id: 2,
    date: "24 Nov 2026",
    time: "11:30 AM",
    customer: "K. Ramesh",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-01",
    phone: "+91 98765 65432",
    status: "Completed",
  },
  {
    id: 3,
    date: "25 Nov 2026",
    time: "09:30 AM",
    customer: "A. Selvan",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0004",
    phone: "+91 98765 61234",
    status: "Pending",
  },
  {
    id: 4,
    date: "25 Nov 2026",
    time: "02:00 PM",
    customer: "P. Kumar",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-12",
    phone: "+91 98765 69876",
    status: "Pending",
  },
  {
    id: 5,
    date: "26 Nov 2026",
    time: "03:00 PM",
    customer: "R. Devi",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0018",
    phone: "+91 98765 62587",
    status: "Completed",
  },
  {
    id: 6,
    date: "26 Nov 2026",
    time: "04:15 PM",
    customer: "M. Lakshmi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2025/0021",
    phone: "+91 98765 61128",
    status: "Pending",
  },
  {
    id: 7,
    date: "27 Nov 2026",
    time: "09:00 AM",
    customer: "V. Prakash",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-08",
    phone: "+91 98765 60314",
    status: "Pending",
  },
  {
    id: 8,
    date: "27 Nov 2026",
    time: "11:00 AM",
    customer: "J. Meena",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0011",
    phone: "+91 98765 64321",
    status: "Completed",
  },
  {
    id: 9,
    date: "27 Nov 2026",
    time: "02:30 PM",
    customer: "D. Arjun",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-15",
    phone: "+91 98765 67452",
    status: "Pending",
  },
  {
    id: 10,
    date: "28 Nov 2026",
    time: "10:30 AM",
    customer: "R. Kavitha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0030",
    phone: "+91 98765 69841",
    status: "Pending",
  },
  {
    id: 11,
    date: "28 Nov 2026",
    time: "12:00 PM",
    customer: "T. Suresh",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-22",
    phone: "+91 98765 63210",
    status: "Completed",
  },
  {
    id: 12,
    date: "28 Nov 2026",
    time: "03:30 PM",
    customer: "P. Nandhini",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0014",
    phone: "+91 98765 68720",
    status: "Pending",
  },
  {
    id: 13,
    date: "29 Nov 2026",
    time: "09:45 AM",
    customer: "K. Senthil",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-04",
    phone: "+91 98765 61289",
    status: "Pending",
  },
  {
    id: 14,
    date: "29 Nov 2026",
    time: "01:15 PM",
    customer: "A. Priya",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0008",
    phone: "+91 98765 67109",
    status: "Completed",
  },
  {
    id: 15,
    date: "30 Nov 2026",
    time: "10:00 AM",
    customer: "N. Babu",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-19",
    phone: "+91 98765 63478",
    status: "Pending",
  },
  {
    id: 16,
    date: "30 Nov 2026",
    time: "02:15 PM",
    customer: "L. Geetha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0026",
    phone: "+91 98765 64930",
    status: "Pending",
  },
  {
    id: 17,
    date: "01 Dec 2026",
    time: "11:30 AM",
    customer: "C. Murugan",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-11",
    phone: "+91 98765 62217",
    status: "Completed",
  },
  {
    id: 18,
    date: "01 Dec 2026",
    time: "04:00 PM",
    customer: "S. Revathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0034",
    phone: "+91 98765 65028",
    status: "Pending",
  },
  {
    id: 19,
    date: "02 Dec 2026",
    time: "09:30 AM",
    customer: "B. Karthik",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-27",
    phone: "+91 98765 68814",
    status: "Pending",
  },
  {
    id: 20,
    date: "02 Dec 2026",
    time: "01:00 PM",
    customer: "P. Shanthi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0016",
    phone: "+91 98765 61945",
    status: "Completed",
  },
  {
    id: 1,
    date: "24 Nov 2026",
    time: "10:00 AM",
    customer: "S. Sumathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0002",
    phone: "+91 98765 67890",
    status: "Pending",
  },
  {
    id: 2,
    date: "24 Nov 2026",
    time: "11:30 AM",
    customer: "K. Ramesh",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-01",
    phone: "+91 98765 65432",
    status: "Completed",
  },
  {
    id: 3,
    date: "25 Nov 2026",
    time: "09:30 AM",
    customer: "A. Selvan",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0004",
    phone: "+91 98765 61234",
    status: "Pending",
  },
  {
    id: 4,
    date: "25 Nov 2026",
    time: "02:00 PM",
    customer: "P. Kumar",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-12",
    phone: "+91 98765 69876",
    status: "Pending",
  },
  {
    id: 5,
    date: "26 Nov 2026",
    time: "03:00 PM",
    customer: "R. Devi",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0018",
    phone: "+91 98765 62587",
    status: "Completed",
  },
  {
    id: 6,
    date: "26 Nov 2026",
    time: "04:15 PM",
    customer: "M. Lakshmi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2025/0021",
    phone: "+91 98765 61128",
    status: "Pending",
  },
  {
    id: 7,
    date: "27 Nov 2026",
    time: "09:00 AM",
    customer: "V. Prakash",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-08",
    phone: "+91 98765 60314",
    status: "Pending",
  },
  {
    id: 8,
    date: "27 Nov 2026",
    time: "11:00 AM",
    customer: "J. Meena",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0011",
    phone: "+91 98765 64321",
    status: "Completed",
  },
  {
    id: 9,
    date: "27 Nov 2026",
    time: "02:30 PM",
    customer: "D. Arjun",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-15",
    phone: "+91 98765 67452",
    status: "Pending",
  },
  {
    id: 10,
    date: "28 Nov 2026",
    time: "10:30 AM",
    customer: "R. Kavitha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0030",
    phone: "+91 98765 69841",
    status: "Pending",
  },
  {
    id: 11,
    date: "28 Nov 2026",
    time: "12:00 PM",
    customer: "T. Suresh",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-22",
    phone: "+91 98765 63210",
    status: "Completed",
  },
  {
    id: 12,
    date: "28 Nov 2026",
    time: "03:30 PM",
    customer: "P. Nandhini",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0014",
    phone: "+91 98765 68720",
    status: "Pending",
  },
  {
    id: 13,
    date: "29 Nov 2026",
    time: "09:45 AM",
    customer: "K. Senthil",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-04",
    phone: "+91 98765 61289",
    status: "Pending",
  },
  {
    id: 14,
    date: "29 Nov 2026",
    time: "01:15 PM",
    customer: "A. Priya",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0008",
    phone: "+91 98765 67109",
    status: "Completed",
  },
  {
    id: 15,
    date: "30 Nov 2026",
    time: "10:00 AM",
    customer: "N. Babu",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-19",
    phone: "+91 98765 63478",
    status: "Pending",
  },
  {
    id: 16,
    date: "30 Nov 2026",
    time: "02:15 PM",
    customer: "L. Geetha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0026",
    phone: "+91 98765 64930",
    status: "Pending",
  },
  {
    id: 17,
    date: "01 Dec 2026",
    time: "11:30 AM",
    customer: "C. Murugan",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-11",
    phone: "+91 98765 62217",
    status: "Completed",
  },
  {
    id: 18,
    date: "01 Dec 2026",
    time: "04:00 PM",
    customer: "S. Revathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0034",
    phone: "+91 98765 65028",
    status: "Pending",
  },
  {
    id: 19,
    date: "02 Dec 2026",
    time: "09:30 AM",
    customer: "B. Karthik",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-27",
    phone: "+91 98765 68814",
    status: "Pending",
  },
  {
    id: 20,
    date: "02 Dec 2026",
    time: "01:00 PM",
    customer: "P. Shanthi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0016",
    phone: "+91 98765 61945",
    status: "Completed",
  },
  {
    id: 1,
    date: "24 Nov 2026",
    time: "10:00 AM",
    customer: "S. Sumathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0002",
    phone: "+91 98765 67890",
    status: "Pending",
  },
  {
    id: 2,
    date: "24 Nov 2026",
    time: "11:30 AM",
    customer: "K. Ramesh",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-01",
    phone: "+91 98765 65432",
    status: "Completed",
  },
  {
    id: 3,
    date: "25 Nov 2026",
    time: "09:30 AM",
    customer: "A. Selvan",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0004",
    phone: "+91 98765 61234",
    status: "Pending",
  },
  {
    id: 4,
    date: "25 Nov 2026",
    time: "02:00 PM",
    customer: "P. Kumar",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-12",
    phone: "+91 98765 69876",
    status: "Pending",
  },
  {
    id: 5,
    date: "26 Nov 2026",
    time: "03:00 PM",
    customer: "R. Devi",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0018",
    phone: "+91 98765 62587",
    status: "Completed",
  },
  {
    id: 6,
    date: "26 Nov 2026",
    time: "04:15 PM",
    customer: "M. Lakshmi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2025/0021",
    phone: "+91 98765 61128",
    status: "Pending",
  },
  {
    id: 7,
    date: "27 Nov 2026",
    time: "09:00 AM",
    customer: "V. Prakash",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-08",
    phone: "+91 98765 60314",
    status: "Pending",
  },
  {
    id: 8,
    date: "27 Nov 2026",
    time: "11:00 AM",
    customer: "J. Meena",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0011",
    phone: "+91 98765 64321",
    status: "Completed",
  },
  {
    id: 9,
    date: "27 Nov 2026",
    time: "02:30 PM",
    customer: "D. Arjun",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-15",
    phone: "+91 98765 67452",
    status: "Pending",
  },
  {
    id: 10,
    date: "28 Nov 2026",
    time: "10:30 AM",
    customer: "R. Kavitha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0030",
    phone: "+91 98765 69841",
    status: "Pending",
  },
  {
    id: 11,
    date: "28 Nov 2026",
    time: "12:00 PM",
    customer: "T. Suresh",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-22",
    phone: "+91 98765 63210",
    status: "Completed",
  },
  {
    id: 12,
    date: "28 Nov 2026",
    time: "03:30 PM",
    customer: "P. Nandhini",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0014",
    phone: "+91 98765 68720",
    status: "Pending",
  },
  {
    id: 13,
    date: "29 Nov 2026",
    time: "09:45 AM",
    customer: "K. Senthil",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-04",
    phone: "+91 98765 61289",
    status: "Pending",
  },
  {
    id: 14,
    date: "29 Nov 2026",
    time: "01:15 PM",
    customer: "A. Priya",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0008",
    phone: "+91 98765 67109",
    status: "Completed",
  },
  {
    id: 15,
    date: "30 Nov 2026",
    time: "10:00 AM",
    customer: "N. Babu",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-19",
    phone: "+91 98765 63478",
    status: "Pending",
  },
  {
    id: 16,
    date: "30 Nov 2026",
    time: "02:15 PM",
    customer: "L. Geetha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0026",
    phone: "+91 98765 64930",
    status: "Pending",
  },
  {
    id: 17,
    date: "01 Dec 2026",
    time: "11:30 AM",
    customer: "C. Murugan",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-11",
    phone: "+91 98765 62217",
    status: "Completed",
  },
  {
    id: 18,
    date: "01 Dec 2026",
    time: "04:00 PM",
    customer: "S. Revathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0034",
    phone: "+91 98765 65028",
    status: "Pending",
  },
  {
    id: 19,
    date: "02 Dec 2026",
    time: "09:30 AM",
    customer: "B. Karthik",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-27",
    phone: "+91 98765 68814",
    status: "Pending",
  },
  {
    id: 20,
    date: "02 Dec 2026",
    time: "01:00 PM",
    customer: "P. Shanthi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0016",
    phone: "+91 98765 61945",
    status: "Completed",
  },
  {
    id: 1,
    date: "24 Nov 2026",
    time: "10:00 AM",
    customer: "S. Sumathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0002",
    phone: "+91 98765 67890",
    status: "Pending",
  },
  {
    id: 2,
    date: "24 Nov 2026",
    time: "11:30 AM",
    customer: "K. Ramesh",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-01",
    phone: "+91 98765 65432",
    status: "Completed",
  },
  {
    id: 3,
    date: "25 Nov 2026",
    time: "09:30 AM",
    customer: "A. Selvan",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0004",
    phone: "+91 98765 61234",
    status: "Pending",
  },
  {
    id: 4,
    date: "25 Nov 2026",
    time: "02:00 PM",
    customer: "P. Kumar",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-12",
    phone: "+91 98765 69876",
    status: "Pending",
  },
  {
    id: 5,
    date: "26 Nov 2026",
    time: "03:00 PM",
    customer: "R. Devi",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0018",
    phone: "+91 98765 62587",
    status: "Completed",
  },
  {
    id: 6,
    date: "26 Nov 2026",
    time: "04:15 PM",
    customer: "M. Lakshmi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2025/0021",
    phone: "+91 98765 61128",
    status: "Pending",
  },
  {
    id: 7,
    date: "27 Nov 2026",
    time: "09:00 AM",
    customer: "V. Prakash",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-08",
    phone: "+91 98765 60314",
    status: "Pending",
  },
  {
    id: 8,
    date: "27 Nov 2026",
    time: "11:00 AM",
    customer: "J. Meena",
    purpose: "Application follow-up",
    contact: "Call",
    chit: "MCSK/2026/0011",
    phone: "+91 98765 64321",
    status: "Completed",
  },
  {
    id: 9,
    date: "27 Nov 2026",
    time: "02:30 PM",
    customer: "D. Arjun",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-15",
    phone: "+91 98765 67452",
    status: "Pending",
  },
  {
    id: 10,
    date: "28 Nov 2026",
    time: "10:30 AM",
    customer: "R. Kavitha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0030",
    phone: "+91 98765 69841",
    status: "Pending",
  },
  {
    id: 11,
    date: "28 Nov 2026",
    time: "12:00 PM",
    customer: "T. Suresh",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-22",
    phone: "+91 98765 63210",
    status: "Completed",
  },
  {
    id: 12,
    date: "28 Nov 2026",
    time: "03:30 PM",
    customer: "P. Nandhini",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0014",
    phone: "+91 98765 68720",
    status: "Pending",
  },
  {
    id: 13,
    date: "29 Nov 2026",
    time: "09:45 AM",
    customer: "K. Senthil",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-04",
    phone: "+91 98765 61289",
    status: "Pending",
  },
  {
    id: 14,
    date: "29 Nov 2026",
    time: "01:15 PM",
    customer: "A. Priya",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0008",
    phone: "+91 98765 67109",
    status: "Completed",
  },
  {
    id: 15,
    date: "30 Nov 2026",
    time: "10:00 AM",
    customer: "N. Babu",
    purpose: "Renewal opportunity",
    contact: "Visit",
    chit: "MFC-19",
    phone: "+91 98765 63478",
    status: "Pending",
  },
  {
    id: 16,
    date: "30 Nov 2026",
    time: "02:15 PM",
    customer: "L. Geetha",
    purpose: "Payment reminder",
    contact: "Call",
    chit: "MCSK/2025/0026",
    phone: "+91 98765 64930",
    status: "Pending",
  },
  {
    id: 17,
    date: "01 Dec 2026",
    time: "11:30 AM",
    customer: "C. Murugan",
    purpose: "Application follow-up",
    contact: "Visit",
    chit: "MFC-11",
    phone: "+91 98765 62217",
    status: "Completed",
  },
  {
    id: 18,
    date: "01 Dec 2026",
    time: "04:00 PM",
    customer: "S. Revathi",
    purpose: "Pending dues",
    contact: "Call",
    chit: "MCSK/2025/0034",
    phone: "+91 98765 65028",
    status: "Pending",
  },
  {
    id: 19,
    date: "02 Dec 2026",
    time: "09:30 AM",
    customer: "B. Karthik",
    purpose: "Document collection",
    contact: "Visit",
    chit: "MFC-27",
    phone: "+91 98765 68814",
    status: "Pending",
  },
  {
    id: 20,
    date: "02 Dec 2026",
    time: "01:00 PM",
    customer: "P. Shanthi",
    purpose: "Installment reminder",
    contact: "Call",
    chit: "MCSK/2026/0016",
    phone: "+91 98765 61945",
    status: "Completed",
  },
];

const canvassers = Array.from({ length: 10 }, () => ({
  name: "A.Arun",
  calls: 20,
  visits: 50,
  applications: 70,
  cancel: 35,
}));

export default function SalesPage() {
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(4);
  const [search, setSearch] = useState("");
  const [statusOverrides, setStatusOverrides] = useState({});
  const [dialogOpen, setDialogOpen] = useState(false);
  const filters = useSelector(selectCustomerFilters);
  const createError = useSelector(selectLeadCreateError);

  const [form, setForm] = useState({
    customer_name: "",
    phone_no: "",
    enquiry_date: "",
    branch: "",
    address: "",
    interested_chit_value: 5,
    source: "",
    status: "PENDING",
    canvasser_name: "",
    reason: "",
  });

  const updateForm = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const rows = useMemo(
    () =>
      demoCalls
        .map((row, index) => ({
          ...row,
          recordKey: `${index}-${row.id}`,
          status: statusOverrides[`${index}-${row.id}`] ?? row.status,
          branch: "Chennai",
          prize: "Prize",
          canvasser: "A. Arun",
        }))
        .filter((row) =>
          `${row.customer} ${row.chit}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        ),
    [search, statusOverrides],
  );
  const columns = [
    {
      key: "sno",
      label: "S.no",
      render: (_, i) => (page - 1) * pageSize + i + 1,
    },
    { key: "date", label: "Date" },
    { key: "time", label: "Time-in" },
    { key: "customer", label: "Customer name" },
    { key: "branch", label: "Branch" },
    { key: "purpose", label: "Purpose" },
    { key: "contact", label: "Contact Type" },
    { key: "chit", label: "Chit ID" },
    {
      key: "prize",
      label: "Prize/Non prize",
      render: (row) => (
        <Chip
          size="small"
          label={row.prize}
          sx={{
            bgcolor: "#000A49",
            color: "#fff",
            borderRadius: "5px",
            fontWeight: 600,
          }}
        />
      ),
    },
    { key: "canvasser", label: "Canvasser name" },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <DropDown
          name={`status-${row.recordKey}`}
          value={row.status}
          onChange={(event) =>
            setStatusOverrides((current) => ({
              ...current,
              [row.recordKey]: event.target.value,
            }))
          }
          data={[
            { name: "Pending", value: "Pending" },
            { name: "Completed", value: "Completed" },
          ]}
          valueKey="value"
          sx={{
            width: 70,
            "& .MuiButtonBase-root": {
              height: 24,
              px: "6px",
              gap: "2px",
              border: "none",
              borderRadius: "5px",
              bgcolor: "#FFF4DF",
              color: "#C87900",
              boxShadow: "none",
              fontSize: 11,
              fontWeight: 600,
              "&:hover": { bgcolor: "#FFEDCC", border: "none" },
              "& > span:last-of-type": { pr: 0 },
              "& svg": { width: 12, height: 12 },
            },
          }}
        />
      ),
    },
  ];
  return (
    <>
      <PageHeader
        title="Sales & Follow-up"
        action={
          // <Button
          //   component={Link}
          //   to="/sales/canvasser-follow-up"
          //   variant="contained"
          //   startIcon={<AddRoundedIcon />}
          // >
          //   Canvasser Follow-up
          // </Button>
          <div>
            <button
              onClick={() => setDialogOpen(true)}
              className="shadow-crm py-2 px-5 rounded-md bg-secondary inline-flex items-center gap-2"
            >
              <AddRoundedIcon
                sx={{ fontSize: "14px", color: "text-primary" }}
              />
              <h1 className="text-sm font-medium font-primary text-primary">
                Canvasser Follow-up
              </h1>
            </button>
          </div>
        }
        showHeaderActions
      />
      {/* <Grid2 container spacing={1.5} className="mb-4">
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total collection"
            value="₹58.2L"
            accent="#27866b"
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard label="Total pending" value="₹44L" accent="#d98e20" />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Completed visits & calls"
            value="48,712"
            icon={AddRoundedIcon}
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Pending visits & calls"
            value="8,712"
            accent="#d98e20"
          />
        </Grid2>
      </Grid2> */}
      <Grid2 container spacing={3} sx={{ mb: "36px" }}>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total collection"
            value="₹58.2L"
            icon={FaHandHoldingDollar}
            valueColor="#25845A"
          />
        </Grid2>

        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total pending"
            value="₹44L"
            icon={FaHandHoldingDollar}
            valueColor="#D99A2B"
          />
        </Grid2>

        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Completed Visit & Call"
            icon={CheckCircleIcon}
            valueColor="#25845A"
            items={[
              { icon: LocationOnOutlinedIcon, value: "48,712" },
              { icon: PhoneInTalkOutlinedIcon, value: "48,712" },
            ]}
          />
        </Grid2>

        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Pending Visit & Call"
            icon={AccessTimeFilledIcon}
            valueColor="#D99A2B"
            items={[
              { icon: LocationOnOutlinedIcon, value: "48,712" },
              { icon: PhoneInTalkOutlinedIcon, value: "48,712" },
            ]}
          />
        </Grid2>
      </Grid2>
      <div className="my-5 space-y-3">
        <SalesFilters
          filters={filters}
          onChange={(next) => {
            dispatch(setFilters(next));
          }}
        />
      </div>
      <Grid2 container spacing={1.5} className="mb-4">
        <Grid2 size={{ xs: 12, md: 6 }}>
          <ReportPanel title="Canvassers Performance Overview">
            {/* <PerformanceBars
              items={[
                { label: "Calls", value: 70 },
                { label: "Visits", value: 84 },
                { label: "Applications", value: 62 },
                { label: "Cancelled", value: 28 },
              ]}
              height={170}
            /> */}
            <CanvasserPerformance data={canvassers} height={782} width={466} />
          </ReportPanel>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <ReportPanel title="My Target vs Achievements">
            {/* <PerformanceBars
              items={[
                { label: "Target", value: 80 },
                { label: "Achievements", value: 64 },
                { label: "Remaining", value: 36 },
              ]}
              height={314}
              width={662}
            /> */}
            <CanvasserTargetChart height={314} />
          </ReportPanel>
          <Grid2 className="mt-4">
            <ReportPanel title="All Branch Performance">
              {/* <PerformanceBars
                items={[
                  { label: "Chennai", value: 86, compare: 48 },
                  { label: "Salem", value: 72, compare: 39 },
                  { label: "Trichy", value: 64, compare: 34 },
                ]}
                height={170}
              /> */}
              <AllBranchPerformanceChart height={420} />
            </ReportPanel>
          </Grid2>
        </Grid2>
      </Grid2>
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: "6px",
            background:
              "linear-gradient(180deg, #E9EDF6 0%, #F5F7FB 50%, #E5EAF4 100%)",
          },
        }}
      >
        <div className="flex flex-col gap-2 pt-4 pl-6">
          <h1 className="text-lg font-semibold font-serif text-primary">
            Add New Enquiry
          </h1>
          <p className="text-xs font-medium font-primary text-body_txt">
            Enter the potential customer's details and chit scheme interest.
          </p>
        </div>
        <DialogContent
          sx={{
            borderRadius: "6px",
            overflowY: "auto",
            scrollbarWidth: "none", // Firefox
            "&::-webkit-scrollbar": {
              display: "none", // Chrome, Edge, Safari
            },
          }}
        >
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <DropDown
              required
              label="Branch"
              name="branch"
              value={form.branch}
              onChange={updateForm("branch")}
              data={["Chennai", "Salem", "Trichy", "Coimbatore"].map(
                (value) => ({
                  name: value,
                  value,
                }),
              )}
              valueKey="value"
            />

            <InputComponent
              required
              label="Customer name"
              name="customer_name"
              value={form.customer_name}
              onChange={updateForm("customer_name")}
              maxLength={100}
            />

            <DateComponent
              required
              label="Enquiry date"
              title="Enquiry date"
              name="enquiry_date"
              value={form.enquiry_date}
              onChange={updateForm("enquiry_date")}
              size="small"
            />

            <InputComponent
              required
              label="Phone number"
              name="phone_no"
              value={form.phone_no}
              onChange={updateForm("phone_no")}
              inputProps={{
                inputMode: "tel",
                maxLength: 20,
                pattern: "[+0-9 ()-]{7,20}",
              }}
              size="small"
            />

            <div className="sm:col-span-2">
              <TextAreaComponent
                label="Address"
                name="address"
                value={form.address}
                onChange={updateForm("address")}
                resize="vertical"
                fullWidth
              />
            </div>
            <InputComponent
              required
              label="Interested Chit Value"
              name="interested_chit_value"
              value={form.phone_no}
              onChange={updateForm("interested_chit_value")}
              size="small"
            />
            <DropDown
              required
              label="Source"
              name="source"
              value={form.source}
              onChange={updateForm("source")}
              data={["Walk-in", "Referral", "Website", "Canvasser"].map(
                (value) => ({
                  name: value,
                  value,
                }),
              )}
              valueKey="value"
            />

            <DropDown
              required
              label="Status"
              name="status"
              value={form.status}
              onChange={updateForm("status")}
              data={[
                { name: "Pending", value: "PENDING" },
                { name: "In progress", value: "IN_PROGRESS" },
                { name: "Converted", value: "CONVERTED" },
                { name: "Lost", value: "LOST" },
              ]}
              valueKey="value"
            />

            <InputComponent
              label="Canvasser name"
              name="canvasser_name"
              value={form.canvasser_name}
              onChange={updateForm("canvasser_name")}
              maxLength={100}
            />

            <div className="sm:col-span-2">
              <TextAreaComponent
                label="Reason / notes"
                name="reason"
                value={form.reason}
                onChange={updateForm("reason")}
                resize="vertical"
                fullWidth
              />
            </div>
          </div>

          {createError && (
            <Alert severity="error" className="mt-3">
              {createError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions
          className="px-3 pb-3"
          sx={{
            borderRadius: "6px",
            paddingRight: "1.5rem",
            paddingBottom: "1rem",
          }}
        >
          {/* <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button
                    type="submit"
                    form="lead-create-form"
                    variant="contained"
                    disabled={createStatus === "loading"}
                  >
                    {createStatus === "loading" ? "Submitting…" : "Submit enquiry"}
                  </Button> */}
          <ButtonComponent
            onClick={() => setDialogOpen(false)}
            label="Cancel"
            width="88px"
            backgroundColor="#EDC27F"
            color="#000A49"
          />
          <ButtonComponent
            label="Submit"
            onClick={() => submitLead}
            width="88px"
            backgroundColor="#000A49"
            color="#FFFF"
          />
        </DialogActions>
      </Dialog>
      <ReportPanel
        title="Follow-up records"
        subtitle="Search by customer name or Chit ID"
        action={
          <InputBase
            placeholder="Search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            startAdornment={
              <SearchRoundedIcon
                className="text-sm text-regular font-primary"
                // sx={{ fontSize: 20, mr: "12px", color: "#2B2F42" }}
              />
            }
            className="w-[170px] sm:w-[290px] h-[38px] px-4 rounded-full bg-[#F5F6F8] text-sm text-[#422B2B] placeholder:text-[#6B7080]"
            // sx={{
            //   width: { xs: 170, sm: 290 },
            //   height: 38,
            //   px: "16px",
            //   borderRadius: "24px",
            //   bgcolor: "#F5F6F8",
            //   fontSize: 14,
            //   color: "#422b2b",
            //   "& input::placeholder": { color: "#6B7080", opacity: 1 },
            // }}
          />
        }
      >
        <TableComponent
          columns={columns}
          data={rows}
          page={page}
          pageSize={pageSize}
          initialDataCount={rows.length}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          showPageSizeSelector={false}
          emptyMessage="No follow-up records match these filters."
          minWidth={1040}
        />
      </ReportPanel>
    </>
  );
}
