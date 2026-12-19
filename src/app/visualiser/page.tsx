
import Link from 'next/link'

export default function VisualiserPage() {
  return (
      <main className="wrap section">
            <div className="eyebrow">Patidar Marble Industries</div>
                  <h1>Tile Visualiser</h1>
                        <p className="muted">
                                Preview your tile selections for different rooms.
                                      </p>

                                            <div className="panel" style={{ marginTop: 24 }}>
                                                    <h2>Choose your room</h2>
                                                            <p>Bathroom · Bedroom · Hall · Drawing Room · Floor</p>
                                                                    <p className="muted">
                                                                              Our interactive tile preview is coming soon.
                                                                                      </p>
                                                                                              <Link className="btn light" href="/catalogue">
                                                                                                        Explore Tiles
                                                                                                                </Link>
                                                                                                                      </div>

                                                                                                                            <div style={{ marginTop: 24 }}>
                                                                                                                                    <Link href="/">← Back to Home</Link>
                                                                                                                                          </div>
                                                                                                                                              </main>
                                                                                                                                                )
                                                                                                                                                }
                                                                                                                                                