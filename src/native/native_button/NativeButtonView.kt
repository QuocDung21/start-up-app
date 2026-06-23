package expo.modules.nativebutton

import android.content.Context
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.widget.Button
import android.widget.FrameLayout
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView

class NativeButtonView : Module() {
    override fun definition() = ModuleDefinition {
        Name("NativeButtonView")

        View(NativeButton::class) {
            Events("onNativePress")

            Prop("title") { view: NativeButton, title: String ->
                view.setTitle(title)
            }

            Prop("disabled") { view: NativeButton, disabled: Boolean ->
                view.setDisabled(disabled)
            }
        }
    }
}

class NativeButton(
    context: Context,
    appContext: AppContext
) : ExpoView(context, appContext) {
    private val density = resources.displayMetrics.density

    private val onNativePress by EventDispatcher()

    private val button = Button(context).also {
        it.text = "Native button"
        it.setTextColor(Color.WHITE)
        it.isAllCaps = false
        it.textSize = 16f

        it.layoutParams = FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT,
        )

        it.setOnClickListener {
            onNativePress(
                mapOf(
                    "timestamp" to System.currentTimeMillis().toDouble()
                )
            )
        }

        addView(it)
    }

    init {
        updateBackground(false)
    }

    fun setTitle(title: String) {
        button.text = title
    }

    fun setDisabled(disabled: Boolean) {
        button.isEnabled = !disabled
        updateBackground(disabled)
    }

    private fun updateBackground(disabled: Boolean) {
        button.background = GradientDrawable().apply {
            cornerRadius = 12f * density
            setColor(
                if (disabled) {
                    Color.GRAY
                } else {
                    Color.rgb(0, 122, 255)
                }
            )
        }
    }
}
