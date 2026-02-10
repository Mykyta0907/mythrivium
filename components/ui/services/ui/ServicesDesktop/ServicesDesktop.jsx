import Header from "@/components/ui/header/Header";
import FirstServiceList from "@/components/ui/services/widgets/FirstServiceList";
import SecondServiceList from "@/components/ui/services/widgets/SecondServiceList";
import TableBody from "@/components/ui/services/common/TableBody/TableBody";
import "./ServicesDesktop.scss";


export default function ServicesDesktop({
  firstSlicedData,
  secondSlicedData,
})
{
  return (
      <section className = 'services'>
        <TableBody firstList = {<FirstServiceList data = {firstSlicedData}/>}
            secondList = {<SecondServiceList data = {secondSlicedData}/>}/>
        <Header type = 'rotable' className = 'services-btn-next animated-component'/>
      </section>
  );
}