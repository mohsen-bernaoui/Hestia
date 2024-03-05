import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import TableOne from '../components/Tables/TableOne';
// import TableThree from '../components/Tables/TableThree';
// import TableTwo from '../components/Tables/TableTwo';
// import DefaultLayout from '../layout/DefaultLayout';
import DefaultLayoutAdmin from "../layout/DefaultLayoutAdmin";
import {useEffect} from "react";
import {jwtDecode} from "jwt-decode";
import {useNavigate} from "react-router-dom";

const Tables = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken');

        if (!accessToken) {
            navigate('/auth/signin');
        } else {
            const decodedToken: any = jwtDecode(accessToken);

            if (decodedToken.role !== 'admin') {
                navigate('/Unauthorized ');
            }
        }
    }, [navigate]);
  return (
    <DefaultLayoutAdmin>
      <Breadcrumb pageName="Tables" />

      <div className="flex flex-col gap-10">
        <TableOne />
        {/* <TableTwo />
        <TableThree /> */}
      </div>
    </DefaultLayoutAdmin>
  );
};

export default Tables;
