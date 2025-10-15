import { useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import Table1 from './Table1';
import Table2 from './Table2';
import Table3 from './Table3';
import Table4 from './Table4';

const ScheduleTabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <Tabs className='my-5'>
        <TabList className='flex flex-wrap justify-center items-center gap-2 w-full cursor-pointer'>
          <Tab 
            className={`text-sm px-5 md:px-7 lg:px-10 xl:px-15 pb-1 pt-0.5 rounded-sm ${activeTab === 0 ? "bg-orange-600 text-white" : "bg-blue-900 text-white"}`}
            onClick={() => setActiveTab(0)}
          >
            Day 1 - Morning
          </Tab>
          <Tab 
            className={`text-sm px-5 md:px-7 lg:px-10 xl:px-15 pb-1 pt-0.5 rounded-sm ${activeTab === 1 ? "bg-orange-600 text-white" : "bg-blue-900 text-white"}`}
            onClick={() => setActiveTab(1)}
          >
            Day 1 - Afternoon
          </Tab>
          <Tab 
            className={`text-sm px-5 md:px-7 lg:px-10 xl:px-15 pb-1 pt-0.5 rounded-sm ${activeTab === 2 ? "bg-orange-600 text-white" : "bg-blue-900 text-white"}`}
            onClick={() => setActiveTab(2)}
          >
            Day 2 - Morning
          </Tab>
          <Tab 
            className={`text-sm px-5 md:px-7 lg:px-10 xl:px-15 pb-1 pt-0.5 rounded-sm ${activeTab === 3 ? "bg-orange-600 text-white" : "bg-blue-900 text-white"}`}
            onClick={() => setActiveTab(3)}
          >
            Day 2 - Afternoon
          </Tab>
        </TabList>
        <TabPanel>
          <Table1 />
        </TabPanel>
        <TabPanel>
          <Table2 />
        </TabPanel>
        <TabPanel>
          <Table3 />
        </TabPanel>
        <TabPanel>
          <Table4 />
        </TabPanel>
      </Tabs>
    </div>
  )
}

export default ScheduleTabs;