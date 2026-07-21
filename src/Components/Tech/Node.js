import React from 'react';

const Node = () => {
    return (
        <>
            <div className="breadcrumb-area">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="breadcrumb_box text-center">
                                <h2 className="breadcrumb-title">Node.js: JavaScript on the Server</h2>
                                <ul className="breadcrumb-list">
                                    <li className="breadcrumb-item"><a href="/">Home</a></li>
                                    <li className="breadcrumb-item"><a href="/technologies">Technologies</a></li>
                                    <li className="breadcrumb-item active">Node.js</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="service-details-wrapper section-space--ptb_100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="content-area">
                                <div className="service-details-content">
                                    <h1>Node.js: JavaScript Powers the Backend</h1>
                                    
                                    <p className="lead">Node.js enables developers to build server-side applications using JavaScript. It's lightweight, efficient, and perfect for building scalable, real-time applications. Used by Netflix, Uber, LinkedIn, PayPal, and thousands of companies for production systems.</p>

                                    <h3 className="mt-50">The Power of JavaScript Everywhere</h3>
                                    <p>Node.js revolutionized backend development by enabling JavaScript to run on the server. Its event-driven, non-blocking architecture makes it ideal for I/O-intensive operations, real-time applications, and microservices.</p>

                                    <h3 className="mt-40">Core Capabilities</h3>
                                    <ul>
                                        <li><strong>Event-Driven Architecture:</strong> Efficient handling of concurrent connections</li>
                                        <li><strong>Non-Blocking I/O:</strong> Handle thousands of concurrent requests efficiently</li>
                                        <li><strong>NPM Package Manager:</strong> Access to 2+ million packages</li>
                                        <li><strong>Excellent for Microservices:</strong> Lightweight and perfect for service-oriented architecture</li>
                                        <li><strong>Real-Time Communication Support:</strong> WebSockets and streaming built-in</li>
                                        <li><strong>Scalable to Millions of Users:</strong> Load balancing and clustering capabilities</li>
                                        <li><strong>JavaScript Everywhere:</strong> Share code between frontend and backend</li>
                                        <li><strong>Excellent Developer Productivity:</strong> Rapid development and deployment</li>
                                    </ul>

                                    <h3 className="mt-40">Real-World Applications</h3>
                                    <p><strong>Real-Time Applications:</strong> Chat systems, live notifications, and collaborative tools.</p>
                                    <p><strong>Streaming Services:</strong> Netflix uses Node.js for serving millions of concurrent users.</p>
                                    <p><strong>IoT Systems:</strong> Lightweight and perfect for connected devices.</p>

                                    <h3 className="mt-40">AppCore's Node.js Success</h3>
                                    <div className="case-study-box mt-30">
                                        <h5>Case Study: Real-Time Collaboration Platform</h5>
                                        <p>We built a collaborative workspace using Node.js:</p>
                                        <ul>
                                            <li>⚡ Supports 50,000+ concurrent connections</li>
                                            <li>🔄 Real-time sync with &lt;100ms latency</li>
                                            <li>📈 Horizontal scaling with ease</li>
                                            <li>🚀 70% faster deployment than traditional stacks</li>
                                        </ul>
                                    </div>

                                    <h3 className="mt-40">Advanced Node.js Patterns</h3>
                                    <ul>
                                        <li>Cluster management for multi-core systems</li>
                                        <li>Streaming for handling large files</li>
                                        <li>Advanced caching strategies</li>
                                        <li>Worker threads for CPU-intensive tasks</li>
                                        <li>Database connection pooling</li>
                                        <li>Message queues for async processing</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="sidebar-area">
                                <div className="sidebar-widget mb-50">
                                    <h5 className="widget-title mb-30">Node.js Strengths</h5>
                                    <ul className="sidebar-list">
                                        <li>⚡ Lightning-Fast Performance</li>
                                        <li>🔄 Real-Time Capabilities</li>
                                        <li>📦 Massive Package Ecosystem</li>
                                        <li>🎯 JavaScript Everywhere</li>
                                        <li>🌐 Excellent for APIs</li>
                                        <li>📊 Scalable Architecture</li>
                                    </ul>
                                </div>

                                <div className="sidebar-widget">
                                    <h5 className="widget-title mb-30">Project Impact</h5>
                                    <div className="metric-item mb-20">
                                        <p className="metric-label">Node.js Projects</p>
                                        <p className="metric-value" style={{color: '#64b1a6', fontSize: '24px', fontWeight: 'bold'}}>85+</p>
                                    </div>
                                    <div className="metric-item mb-20">
                                        <p className="metric-label">Concurrent Users</p>
                                        <p className="metric-value" style={{color: '#64b1a6', fontSize: '24px', fontWeight: 'bold'}}>100k+</p>
                                    </div>
                                    <div className="metric-item">
                                        <p className="metric-label">Uptime</p>
                                        <p className="metric-value" style={{color: '#64b1a6', fontSize: '24px', fontWeight: 'bold'}}>99.95%</p>
                                    </div>
                                </div>

                                <div className="sidebar-widget mt-50">
                                    <h5 className="widget-title mb-30">Global Leaders</h5>
                                    <p className="small">Netflix, Uber, LinkedIn, PayPal, Walmart, and Trello use Node.js for production systems handling massive scale.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Node;
