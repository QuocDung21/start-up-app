internal import ExpoModulesCore
internal import MapKit

final class NativeMapViewModule: Module {
    func definition() -> ModuleDefinition {
        Name("NativeMapView")

        View(NativeMapView.self) {
            Prop("latitude") { (view: NativeMapView, latitude: Double) in
                view.latitude = latitude
                view.scheduleUpdateRegion()
            }

            Prop("longitude") { (view: NativeMapView, longitude: Double) in
                view.longitude = longitude
                view.scheduleUpdateRegion()
            }

            Prop("latitudeDelta") { (view: NativeMapView, latitudeDelta: Double) in
                view.latitudeDelta = latitudeDelta
                view.scheduleUpdateRegion()
            }

            Prop("longitudeDelta") { (view: NativeMapView, longitudeDelta: Double) in
                view.longitudeDelta = longitudeDelta
                view.scheduleUpdateRegion()
            }

            Prop("showsUserLocation") { (view: NativeMapView, showsUserLocation: Bool) in
                view.mapView.showsUserLocation = showsUserLocation
            }

            Prop("markerTitle") { (view: NativeMapView, markerTitle: String?) in
                view.markerTitle = markerTitle
                view.updateMarker()
            }

            Events("onRegionChange")
        }
    }
}

final class NativeMapView: ExpoView, MKMapViewDelegate {
    let mapView = MKMapView()
    let onRegionChange = EventDispatcher()

    var latitude: Double = 10.7769
    var longitude: Double = 106.7009
    var latitudeDelta: Double = 0.05
    var longitudeDelta: Double = 0.05
    var markerTitle: String?

    private var marker: MKPointAnnotation?
    private var isUpdatingFromProps = false
    private var pendingRegionUpdate = false

    required init(appContext: AppContext? = nil) {
        super.init(appContext: appContext)

        clipsToBounds = true

        mapView.delegate = self
        mapView.translatesAutoresizingMaskIntoConstraints = false
        addSubview(mapView)

        NSLayoutConstraint.activate([
            mapView.topAnchor.constraint(equalTo: topAnchor),
            mapView.leadingAnchor.constraint(equalTo: leadingAnchor),
            mapView.trailingAnchor.constraint(equalTo: trailingAnchor),
            mapView.bottomAnchor.constraint(equalTo: bottomAnchor),
        ])

        updateRegion(animated: false)
        updateMarker()
    }

    func scheduleUpdateRegion() {
        if pendingRegionUpdate {
            return
        }

        pendingRegionUpdate = true

        DispatchQueue.main.async { [weak self] in
            guard let self else {
                return
            }

            self.pendingRegionUpdate = false
            self.updateRegion(animated: true)
        }
    }

    func updateRegion(animated: Bool = true) {
        guard
            CLLocationCoordinate2DIsValid(
                CLLocationCoordinate2D(latitude: latitude, longitude: longitude)
            )
        else {
            return
        }

        let safeLatitudeDelta = max(latitudeDelta, 0.001)
        let safeLongitudeDelta = max(longitudeDelta, 0.001)

        let center = CLLocationCoordinate2D(
            latitude: latitude,
            longitude: longitude
        )

        let span = MKCoordinateSpan(
            latitudeDelta: safeLatitudeDelta,
            longitudeDelta: safeLongitudeDelta
        )

        let region = MKCoordinateRegion(center: center, span: span)

        isUpdatingFromProps = true
        mapView.setRegion(region, animated: animated)

        if !animated {
            isUpdatingFromProps = false
        }

        updateMarker()
    }

    func updateMarker() {
        let coordinate = CLLocationCoordinate2D(
            latitude: latitude,
            longitude: longitude
        )

        guard CLLocationCoordinate2DIsValid(coordinate) else {
            return
        }

        if marker == nil {
            let annotation = MKPointAnnotation()
            marker = annotation
            mapView.addAnnotation(annotation)
        }

        marker?.coordinate = coordinate
        marker?.title = markerTitle
    }

    func mapView(_ mapView: MKMapView, regionDidChangeAnimated animated: Bool) {
        if isUpdatingFromProps {
            isUpdatingFromProps = false
            return
        }

        let region = mapView.region

        onRegionChange([
            "latitude": region.center.latitude,
            "longitude": region.center.longitude,
            "latitudeDelta": region.span.latitudeDelta,
            "longitudeDelta": region.span.longitudeDelta,
        ])
    }
}
