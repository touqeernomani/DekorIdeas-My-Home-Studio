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
import android.view.View;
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
    // Android 15/16 may draw edge-to-edge by default. Place the entire WebView
    // between status and navigation bars, including gesture-navigation devices.
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
    WindowInsetsControllerCompat controller = new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
    controller.setAppearanceLightStatusBars(true);
    controller.setAppearanceLightNavigationBars(true);
    View web = getBridge().getWebView();
    ViewCompat.setOnApplyWindowInsetsListener(web, (view, insets) -> {
      Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
      view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
      return insets;
    });
    ViewCompat.requestApplyInsets(web);
  }
}
`;
fs.writeFileSync(main,code);
// Change visible Android launcher label while retaining unique package name.
const strings=path.join(dest,'values','strings.xml');
if(fs.existsSync(strings)){let s=fs.readFileSync(strings,'utf8');s=s.replace(/(<string name="app_name">)[^<]*(<\/string>)/,'$1Dekor Ideas$2');s=s.replace(/(<string name="title_activity_main">)[^<]*(<\/string>)/,'$1Dekor Ideas$2');fs.writeFileSync(strings,s)}
console.log('Applied genuine Dekor Ideas app icon, name and Android safe areas.');
