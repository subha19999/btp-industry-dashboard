using dashboard from '../db/schema';

service DashboardService {
  entity Industries as projection on dashboard.Industries;
  entity Offerings as projection on dashboard.Offerings;
  entity IndustryOfferings as projection on dashboard.IndustryOfferings;
}
