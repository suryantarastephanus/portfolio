import HealthController from './HealthController'
import PortfolioController from './PortfolioController'
import DashboardController from './DashboardController'
import UserController from './UserController'
import Admin from './Admin'
import Settings from './Settings'
const Controllers = {
    HealthController: Object.assign(HealthController, HealthController),
PortfolioController: Object.assign(PortfolioController, PortfolioController),
DashboardController: Object.assign(DashboardController, DashboardController),
UserController: Object.assign(UserController, UserController),
Admin: Object.assign(Admin, Admin),
Settings: Object.assign(Settings, Settings),
}

export default Controllers