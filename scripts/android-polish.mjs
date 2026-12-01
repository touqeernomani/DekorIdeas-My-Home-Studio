import fs from 'node:fs';
import path from 'node:path';
const dest='android/app/src/main/res';
if(!fs.existsSync(dest)) throw new Error('Run npx cap add android before branding');
fs.cpSync('android-branding/res',dest,{recursive:true,force:true});
const base='android/app/src/main/java';
function findMain(dir){for(const n of fs.readdirSync(dir)){let p=path.join(dir,n);if(fs.statSync(p).isDirectory()){let q=findMain(p);if(q)return q;}else if(n==='MainActivity.java')return p;}return null}
const main=findMain(base);
if(!main)throw new Error('MainActivity.java not found; check Capacitor Android version');
const pkg=fs.readFileSync(main,'utf8').match(/package\s+([\w.]+)\s*;/)?.[1];
if(!pkg)throw new Error('Android Java package not found');
const code=`package ${pkg};

import android.os.Bundle;
import android.graphics.Color;
import android.view.View;
import android.widget.FrameLayout;
import com.getcapacitor.BridgeActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    // Android 15+ renders apps edge-to-edge. Inset the CONTENT CONTAINER,
    // not the WebView; padding WebView itself leaves the HTML drawing under
    // the status bar and can misplace fixed bottom navigation.
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
    getWindow().getDecorView().setBackgroundColor(Color.rgb(248,245,237));
    WindowInsetsControllerCompat controller = new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
    controller.setAppearanceLightStatusBars(true);
    controller.setAppearanceLightNavigationBars(true);
    FrameLayout content = findViewById(android.R.id.content);
    content.setBackgroundColor(Color.rgb(248,245,237));
    ViewCompat.setOnApplyWindowInsetsListener(content, (view, insets) -> {
      Insets bars = insets.getInsets(WindowInsetsCompat.Type.statusBars()
        | WindowInsetsCompat.Type.navigationBars()
        | WindowInsetsCompat.Type.displayCutout());
      view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
      return insets;
    });
    ViewCompat.requestApplyInsets(content);
  }
}
`;
fs.writeFileSync(main,code);
// Change visible Android launcher label while retaining unique package name.
const strings=path.join(dest,'values','strings.xml');
if(fs.existsSync(strings)){let s=fs.readFileSync(strings,'utf8');s=s.replace(/(<string name="app_name">)[^<]*(<\/string>)/,'$1Dekor Ideas$2');s=s.replace(/(<string name="title_activity_main">)[^<]*(<\/string>)/,'$1Dekor Ideas$2');fs.writeFileSync(strings,s)}
console.log('Applied Dekor Ideas launcher branding and Android content-container insets.');
