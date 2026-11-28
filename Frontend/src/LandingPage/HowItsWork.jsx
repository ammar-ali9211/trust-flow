const HowItsWork = () => {
    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">How It Works</h2>
            <div className="row">
                <div className="col-md-4 text-center">
                    <div className="bg-brand-yellow rounded-circle d-inline-block p-3 mb-3">
                        <i className="bi bi-person-fill fs-1"></i>
                    </div>
                    <h4>Create Account</h4>
                    <p>Sign up and create your profile as a freelancer or client.</p>
                </div>
                <div className="col-md-4 text-center">
                    <div className="bg-brand-yellow rounded-circle d-inline-block p-3 mb-3">
                        <i className="bi bi-search fs-1"></i>
                    </div>
                    <h4>Find Work</h4>
                    <p>Explore opportunities and find the perfect match for your skills.</p>
                </div>
                <div className="col-md-4 text-center">
                    <div className="bg-brand-yellow rounded-circle d-inline-block p-3 mb-3">
                        <i className="bi bi-check-circle fs-1"></i>
                    </div>
                    <h4>Complete Projects</h4>
                    <p>Deliver high-quality work and get paid upon completion.</p>
                </div>
            </div>
        </div>
    );
};

export default HowItsWork;