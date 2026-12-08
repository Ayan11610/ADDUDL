// Skeletons shown while a page's data loads (load-Dashboard ERR-16a, load-Table ERR-16b,
// load-Detail ERR-16c): grey bars in the page's layout. "rows" is the table without the page
// title, for a tab inside a page that already shows its header.
const bar = (width, height) => <div className="sk" style={{ width, height }} />;
const repeat = (count, render) => Array.from({ length: count }, (_, index) => render(index));

const rowsPanel = (
  <div className="pn sk-rows">
    {repeat(8, (index) => (
      <div className="li" key={index}>
        {bar(32, 32)}
        {bar('30%', 14)}
        <div className="x sk-end">{bar('100%', 14)}</div>
      </div>
    ))}
  </div>
);

function Dashboard({ tiles }) {
  return (
    <>
      {bar(200, 28)}
      <div className="st">
        {repeat(tiles, (index) => (
          <div className="sc" key={index}>
            {bar('60%', 12)}
            <div className="sk-gap" />
            {bar('40%', 26)}
          </div>
        ))}
      </div>
      <div className="g2">
        <div className="pn pb sk-stack sk-tall">{repeat(6, (index) => <div key={index}>{bar('100%', 20)}</div>)}</div>
        <div className="pn pb sk-stack">{repeat(4, (index) => <div key={index}>{bar('100%', 40)}</div>)}</div>
      </div>
    </>
  );
}

function Detail() {
  return (
    <>
      {bar(240, 28)}
      <div className="g2">
        <div className="sk sk-media" />
        <div className="pn pb sk-stack">
          {bar('50%', 14)}
          {bar('70%', 30)}
          {repeat(5, (index) => <div key={index}>{bar('100%', 10)}</div>)}
        </div>
      </div>
    </>
  );
}

export default function Skeleton({ kind = 'table', tiles = 4 }) {
  let body = <>{bar(160, 28)}{rowsPanel}</>;
  if (kind === 'dashboard') body = <Dashboard tiles={tiles} />;
  if (kind === 'detail') body = <Detail />;
  if (kind === 'rows') body = rowsPanel;
  return <div className="sk-page" role="status" aria-label="Loading">{body}</div>;
}
