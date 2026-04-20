import React, { useEffect, useState } from "react";
import { Meteor } from "meteor/meteor";

export const Info = () => {
  const [myPublicIp, setMyPublicIp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    // Call getMyPublicIp
    Meteor.call("getMyPublicIp", (err, res) => {
      if (!mounted) return;
      if (err) {
        setError(err.message || "Failed to fetch IP");
      } else {
        setMyPublicIp(res);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="page">
      <main className="main">
        <section>
          <h2 className="section-title">My Public IP</h2>
          <div className="card resource-card">
            <div className="resource-content">
              {loading && <span>Loading...</span>}
              {!loading && error && <span>Error: {error}</span>}
              {!loading && !error && <span>{myPublicIp || "—"}</span>}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
