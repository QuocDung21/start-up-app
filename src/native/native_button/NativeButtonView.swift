internal import ExpoModulesCore
import UIKit

class NativeButtonView: Module {
    public func definition() -> ModuleDefinition {
        Name("NativeButtonView")

        View(NativeButton.self) {
            Events("onNativePress")

            Prop("title") { (view, title: String) in
                view.setTitle(title)
            }

            Prop("disabled") { (view, disabled: Bool) in
                view.setDisabled(disabled)
            }
        }
    }
}

class NativeButton: ExpoView {
    let onNativePress = EventDispatcher()
    private let button = UIButton(type: .system)

    required init(appContext: AppContext? = nil) {
        super.init(appContext: appContext)

        button.setTitle("Native button", for: .normal)
        button.setTitleColor(.white, for: .normal)
        button.setTitleColor(.white.withAlphaComponent(0.6), for: .disabled)
        button.backgroundColor = .systemBlue
        button.layer.cornerRadius = 12
        button.titleLabel?.font = .systemFont(ofSize: 16, weight: .semibold)
        button.addTarget(self, action: #selector(handlePress), for: .touchUpInside)

        addSubview(button)
    }

    override func layoutSubviews() {
        super.layoutSubviews()
        button.frame = bounds
    }

    func setTitle(_ title: String) {
        button.setTitle(title, for: .normal)
    }

    func setDisabled(_ disabled: Bool) {
        button.isEnabled = !disabled
        button.backgroundColor = disabled ? .systemGray : .systemBlue
    }

    @objc private func handlePress() {
        onNativePress([
            "timestamp": Date().timeIntervalSince1970 * 1000
        ])
    }
}
