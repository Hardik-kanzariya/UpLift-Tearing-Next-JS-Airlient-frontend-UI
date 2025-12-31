// ------------------ Stats Card Type ------------------
export type StatItem = {
  title: string;
  value: string;
  change: number;
  up: boolean;
};


// ------------------ Notifications ------------------
export type NotificationItem = {
  id: number;
  title: string;
  datetime: string;
};


// ------------------ Professional Section ------------------
export type Professional = {
  id: number;
  name: string;
  role: string;
  reviews: number;
  rating: number;
  articles: string;
  image: string;
};


// ------------------ Campaigns ------------------
export type Campaign = {
  id: number;
  title: string;
  created: string;
  date: string;
  status: "Live" | "Scheduled" | "Completed" | "Paused";
};


// ------------------ Applications Page Types ------------------
export type ApplicationStatus = "Pending" | "Accepted" | "Rejected";

export type Application = {
  id: number;
  role: string;
  name: string;
  email: string;
  phone: string;
  document: string;
  status: ApplicationStatus;
};


// ------------------ Pagination ------------------
export type Pagination = {
  page: number;
  totalPages: number;
};


// STATUS COLOR MAP TYPE
export type StatusColorMap = Record<ApplicationStatus, string>;

