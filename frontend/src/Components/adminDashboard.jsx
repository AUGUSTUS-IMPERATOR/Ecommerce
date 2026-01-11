import React, { useEffect, useState } from 'react';
import sales from '../imgs/money.svg';
import users from '../imgs/users.svg';
import Cards from './card';
import dashboardCss from './dashboard.module.css';
import axios from 'axios';
import Histo from './histo';
import PieChart from './pie';
import AllPurchases from './purchases';
import LatestFivePurchases from './latest5Purchases';
import Sidebar from './sideBar';

const startDate = '2024-01-01';
const endDate = '2024-12-31';

const AdminDashboard = () => {
  const [totalSales, setTotalSales] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchaseData = async () => {
      try {
        const salesResponse = await axios.get('http://localhost:8080/purchase/totalAmount');
        const usersResponse = await axios.get('http://localhost:8080/users/numberOfUsers');
        setTotalSales(salesResponse.data);
        setTotalUsers(usersResponse.data);
      } catch (error) {
        setError(error.message || 'An error occurred while fetching data.');
      } finally {
        setLoading(false);
      }
    };

    fetchPurchaseData();
  }, []);

  if (error) {
    return <p className={dashboardCss.error}>Error: {error}</p>;
  }
  if (loading) {
    return <div className={dashboardCss.loading}>Loading...</div>;
  }

  return (
    <div className="something">
      <Sidebar/>
      <div className={dashboardCss.container}>
      <div className={dashboardCss.CardsContainers}>
        <Cards image={sales} title="Total Sales" number={totalSales} isCurrency={true} className={dashboardCss.currCardStyle}/>
        <Cards image={users} title="Total Customers" number={totalUsers} />
      </div>
      <div className={dashboardCss.Grids}>
        <div className={dashboardCss.chart}>
          <Histo start={startDate} end={endDate} />
        </div>
        <div className={dashboardCss.chart}>
          <PieChart />
        </div>
      </div>
        {/* <AllPurchases/> */}
        <LatestFivePurchases/>
      </div>
    </div>
    
  );
};

export default AdminDashboard;
