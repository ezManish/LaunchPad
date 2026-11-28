import {
  placementOverviewStats,
  departmentPlacementStats,
  companyPlacementDistribution,
  packageDistributionData,
} from '../data/analyticsData';
import { APPLICATION_STATUSES } from '../data/applications';

export function getPlacementStatistics(applications = []) {
  const placementRate = (
    (placementOverviewStats.totalPlacedStudents / placementOverviewStats.totalRegisteredStudents) *
    100
  ).toFixed(1);

  const statusCounts = APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter((app) => app.status === status).length,
  })).filter((item) => item.count > 0);

  return {
    overview: {
      ...placementOverviewStats,
      placementRate: Number(placementRate),
    },
    departmentStats: departmentPlacementStats.map((dept) => ({
      ...dept,
      placementRate: Number(((dept.placed / dept.registered) * 100).toFixed(1)),
    })),
    companyDistribution: companyPlacementDistribution,
    packageDistribution: packageDistributionData,
    applicationStatusDistribution: statusCounts,
  };
}
