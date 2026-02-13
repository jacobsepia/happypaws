export default function ServiceCard({ service }) {
    return (
        <div className="service-card group">
            <div className="service-card-header">
                <div className="service-card-icon">
                    {service.icon}
                </div>
                <h3>{service.title}</h3>
            </div>
            <p>{service.description}</p>
            <div className="service-card-price">{service.price}</div>
            <ul className="service-card-features">
                {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                ))}
            </ul>
        </div>
    );
}
