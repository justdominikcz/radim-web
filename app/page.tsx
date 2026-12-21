export default function Home() {
  return (
    <main className="shell">
      <aside className="rail">
        <div className="mark"><img src="/radim-logo.webp" alt="" /></div>
        <div className="railGroup">
          <div className="railIcon active"><i className="gridIcon" /></div>
          <div className="railIcon"><i className="bookIcon" /></div>
          <div className="railIcon"><i className="fileIcon" /></div>
          <div className="railIcon"><i className="shieldIcon" /></div>
          <div className="railIcon"><i className="usersIcon" /></div>
        </div>
        <div className="railBottom">
          <div className="railIcon"><i className="settingsIcon" /></div>
          <div className="avatar" />
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="crumb"><span className="crumbDot" /><span className="crumbLine" /></div>
          <div className="topActions"><div className="searchShape" /><div className="userShape" /></div>
        </header>

        <div className="canvas">
          <div className="hero">
            <div className="heroGlow" />
            <img className="heroLogo" src="/radim-logo.webp" alt="" />
            <div className="heroLines"><b /><i /><i /></div>
            <div className="heroOrnament" />
          </div>

          <div className="sectionHead"><span /><i /></div>
          <div className="featureGrid">
            <div className="featureCard"><div className="cardIcon" /><div className="line wide" /><div className="line short" /></div>
            <div className="featureCard"><div className="cardIcon" /><div className="line wide" /><div className="line short" /></div>
            <div className="featureCard"><div className="cardIcon" /><div className="line wide" /><div className="line short" /></div>
          </div>

          <div className="lowerGrid">
            <div className="panel">
              <div className="panelHead"><span /><i /></div>
              <div className="rowSkeleton"><b /><span /><i /></div>
              <div className="rowSkeleton"><b /><span /><i /></div>
              <div className="rowSkeleton"><b /><span /><i /></div>
              <div className="rowSkeleton"><b /><span /><i /></div>
            </div>
            <div className="panel sidePanel">
              <div className="panelHead"><span /><i /></div>
              <div className="circleWrap"><div className="circle" /></div>
              <div className="line centerLine" />
              <div className="line centerLine smallLine" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
