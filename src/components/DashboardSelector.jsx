import { useEffect, useState, Fragment } from 'react';
import {getAllProductIds, getMeasurementIds, getSampleIds} from '../services/mocked_database'
import SingleSelector from './SingleSelector'
import MappingDashboard from '../pages/MappingDashboard.jsx'

function DashboardSelector() {
    const dashdoards = {"-": null, "Mapping Analysis": MappingDashboard, "Batch Analysis": null}
    const [selectedDashboard, setSelectedDashboard] = useState("-");

    return (
        <Fragment>
            <label>Dashboard:</label>
            <SingleSelector
                name="Dashboard"
                choices={Object.keys(dashdoards)}
                selectedChoice={selectedDashboard}
                setSelectedChoice={setSelectedDashboard}/>
        </Fragment>
    );
}

export default DashboardSelector;