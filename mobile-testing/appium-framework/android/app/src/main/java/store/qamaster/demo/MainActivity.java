package store.qamaster.demo;
import android.app.Activity;
import android.os.Bundle;
import android.text.InputType;
import android.view.View;
import android.widget.*;
public final class MainActivity extends Activity {
  private LinearLayout body;
  private int count;
  private boolean signedIn, confirmed;
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    if(state!=null){count=state.getInt("count");signedIn=state.getBoolean("signedIn");confirmed=state.getBoolean("confirmed");}
    if(signedIn)home();else login();
  }
  @Override public void onSaveInstanceState(Bundle out){super.onSaveInstanceState(out);out.putInt("count",count);out.putBoolean("signedIn",signedIn);out.putBoolean("confirmed",confirmed);}
  private void page(){ScrollView sc=new ScrollView(this);body=new LinearLayout(this);body.setOrientation(LinearLayout.VERTICAL);int pad=(int)(16*getResources().getDisplayMetrics().density);body.setPadding(pad,pad,pad,pad);sc.addView(body);setContentView(sc);}
  private TextView label(String text,String id){TextView v=new TextView(this);v.setText(text);v.setTextSize(20);v.setContentDescription(id);body.addView(v);return v;}
  private EditText field(String hint,String id,int type){EditText v=new EditText(this);v.setHint(hint);v.setContentDescription(id);v.setInputType(type);v.setSingleLine();body.addView(v);return v;}
  private Button button(String title,String id,Runnable run){Button v=new Button(this);v.setText(title);v.setContentDescription(id);v.setOnClickListener(w->run.run());body.addView(v);return v;}
  private void login(){page();label("BookCart Demo","login-title");EditText user=field("Username","username",InputType.TYPE_CLASS_TEXT);EditText pass=field("Password","password",InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_VARIATION_PASSWORD);
    TextView error=label("Invalid demo credentials","login-error");error.setVisibility(View.GONE);
    button("Sign in","login",()->{if(user.getText().toString().equals("demo")&&pass.getText().toString().equals("demo-password")){signedIn=true; home();}else error.setVisibility(View.VISIBLE);});
  }
  private void home(){page(); label("BookCart Home","home-title");label("Cart items","cart-label");label(Integer.toString(count),"cart-count");button("Add book","add-book",()->{count=1;confirmed=false;home();});
    Button checkout=button("Checkout","checkout",()->{if(count>0){count=0;confirmed=true;home();}});checkout.setEnabled(count>0);
    if(confirmed)label("Order confirmed","order-confirmed");
    button("Sign out","sign-out",()->{signedIn=false;count=0;confirmed=false;login();});
  }
}
