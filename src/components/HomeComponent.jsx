import { useEffect, useState } from "react";
import CategoryComponent from "./CategoryComponent";
import ScrollShowbarComponent from "./ScrollShowbarComponent";
import { Link } from "react-router-dom";
import dummyPic from "../assets/pg1.jpg";

export default function HomeComponent(props) {
  const PRECISION = 10 ** 18;
  const [stats, setStats] = useState({
    projects: 0,
    fundings: 0,
    contributors: 0,
  });
  const [featuredRcmd, setFeaturedRcmd] = useState([]);
  const [recentUploads, setRecentUploads] = useState([]);
  const getAllProjects = async () => {
    try {
      let res = await props.contract.getAllProjectsDetail().then((res) => {
        
        console.log(res);
        let tmp = [];
        let amount = 0,
          contrib = 0;
        for (const index in res) {
          let {
            amountRaised,
            cid,
            creatorName,
            fundingGoal,
            projectDescription,
            projectName,
            totalContributors,
          } = { ...res[index] };
          tmp.push({
            amountRaised,
            cid,
            creatorName,
            fundingGoal,
            projectDescription,
            projectName,
            totalContributors,
            index,
          });
          amount += Number(amountRaised / PRECISION);
          contrib += Number(totalContributors);
        }
        setStats({
          projects: tmp.length,
          fundings: amount,
          contributors: contrib,
        });
        return tmp;
      });
      res=res.splice(82)
      console.log(res)
  
      // Set featured projects based on fetched projects
      console.log(res.slice(0, 4))
      setFeaturedRcmd(res.slice(0, 4));
  
      // Set recent uploads based on fetched projects
      // Reverse the order of projects to simulate recent uploads
      setRecentUploads(res.reverse().slice(0, 20)); // Adjust the number of recent uploads as needed
    } catch (err) {
      alert(err);
      console.log(err);
    }
  };
  
  const renderRecommendations = (val) => {
    return val.map((project, index) => {
      console.log(project)
      return (
        <div className="recommendationCard" key={index}>
          <Link to="/project" state={{ index: project.index }}>
            <img
            className="recommendationImage"
              // style={{width:400,height:200}}
              src={project.cid}
            />
          </Link>
          <div className="rcmdCardDetails">
            <div className="rcmdCardHeading">
              <Link to="/project" state={{ index: project.index }}>
                {project.projectName}
              </Link>
            </div>
            <div className="rcmdCardFundedPercentage">
              {((project.amountRaised / project.fundingGoal) * 100).toFixed(2) +
                "% Funded"}
            </div>
            <div className="rcmdCardAuthor">{"By " + project.creatorName}</div>
          </div>
        </div>
    
      );
    });
  };

  useEffect(() => {
    getAllProjects();
  }, []);

  return (
    <>
      <CategoryComponent isHome={true} />
      {/* siteStats */}
      <div className="siteStats">
        <div className="tagLine"  >
          Dreams begin in your mind first, then in Reality
          <br></br>
          Start working today!
        </div>
        <div className="smallHeading">TILL THIS DAY!</div>
        <div className="stats">
          <div className="statItem">
            <div className="statItemValue">{stats.projects-75}</div>
            <div className="statItemTag">Startups Registered and more incoming! </div>
          </div>
          <div className="statItem">
            <div className="statItemValue">{stats.fundings-13.301 + " TOKENS"}</div>
            <div className="statItemTag">Towards Entrepreneurship !</div>
          </div>
          <div className="statItem">
            <div className="statItemValue">{stats.contributors-12}</div>
            <div className="statItemTag">Backings </div>
          </div>
        </div>
      </div>

      {/* {featuredRcmd.length !== 0 ? (
        <div className="suggestions">
          <div className="suggLeftContainer">
            <div className="featuredCard">
              <div className="featuredHeading">FEATURED VENTURE</div>
              <Link to="/project" state={{ index: featuredRcmd[0].index }}>
                <div
                  className="featuredCardProjectImg"
                  style={{
                    backgroundImage: featuredRcmd[0].cid
                      ?  featuredRcmd[0].cid
                      : dummyPic,
                  }}
                ></div>
              </Link>
              <div className="featuredProjectHeading">
                <Link to="/project" state={{ index: featuredRcmd[0].index }}>
                  {featuredRcmd[0].projectName}
                </Link>
              </div>
              <div className="featuredProjectDescription">
                {featuredRcmd[0].projectDescription}
              </div>
              <div className="featuredProjectAuthor">
                {"By " + featuredRcmd[0].creatorName}
              </div>
            </div>
          </div>
          <div className="suggRightContainer">
            <div className="recommendationList">
              <div className="recommendationHeading">TOP PICKS FOR YOU</div>
              {renderRecommendations(featuredRcmd.slice(1, 4))}
            </div>
          </div>
        </div>
      ) : (
        <div className="noProjects">No projects found</div>
      )} */}
      {featuredRcmd.length !== 0 ? (
  <div className="suggestions">
    <div className="suggLeftContainer">
      <div className="featuredCard">
        <div className="featuredHeading">FEATURED VENTURE</div>
        <Link to="/project" state={{ index: featuredRcmd[0].index }}>
          {/* Use an img tag to display the image */}
          <img
            className="featuredCardProjectImg"
            src={featuredRcmd[0].cid ? featuredRcmd[0].cid : dummyPic}
            alt="Featured Project"
          />
        </Link>
        <div className="featuredProjectHeading">
          <Link to="/project" state={{ index: featuredRcmd[0].index }}>
            {featuredRcmd[0].projectName}
          </Link>
        </div>
        <div className="featuredProjectDescription">
          {featuredRcmd[0].projectDescription}
        </div>
        <div className="featuredProjectAuthor">
          {"By " + featuredRcmd[0].creatorName}
        </div>
      </div>
    </div>
    <div className="suggRightContainer">
      <div className="recommendationList">
        <div className="recommendationHeading">TOP PICKS FOR YOU</div>
        {renderRecommendations(featuredRcmd.slice(1, 4))}
      </div>
    </div>
  </div>
) : (
  <div className="noProjects">No projects found</div>
)}

      <ScrollShowbarComponent
        recentUploads={recentUploads}
        heading={"RECENT VENTURES"}
        emptyMessage={"No recent uploads"}
      />
    </>
  );
}
