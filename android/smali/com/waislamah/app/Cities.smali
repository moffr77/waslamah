.class public final Lcom/waislamah/app/Cities;
.super Ljava/lang/Object;
.source "Cities.java"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/waislamah/app/Cities$City;
    }
.end annotation


# static fields
.field public static final ALL:[Lcom/waislamah/app/Cities$City;


# direct methods
.method static constructor <clinit>()V
    .locals 16

    .line 14
    const/16 v0, 0x1b

    new-array v0, v0, [Lcom/waislamah/app/Cities$City;

    new-instance v8, Lcom/waislamah/app/Cities$City;

    const-string v2, "matareya"

    const-string v3, "\u0627\u0644\u0645\u0637\u0631\u064a\u0629\u060c \u062f\u0643\u0631\u0646\u0633"

    const-wide v4, 0x403f2dfa43fe5c92L    # 31.1796

    const-wide v6, 0x404002b6ae7d566dL    # 32.0212

    move-object v1, v8

    invoke-direct/range {v1 .. v7}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v1, 0x0

    aput-object v8, v0, v1

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v10, "mansoura"

    const-string v11, "\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629"

    const-wide v12, 0x403f0a786c22680aL    # 31.0409

    const-wide v14, 0x403f60e560418937L    # 31.3785

    move-object v9, v1

    invoke-direct/range {v9 .. v15}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x1

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "cairo"

    const-string v5, "\u0627\u0644\u0642\u0627\u0647\u0631\u0629"

    const-wide v6, 0x403e0b5dcc63f141L    # 30.0444

    const-wide v8, 0x403f3c56d5cfaaceL    # 31.2357

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x2

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "giza"

    const-string v5, "\u0627\u0644\u062c\u064a\u0632\u0629"

    const-wide v6, 0x403e035a858793deL    # 30.0131

    const-wide v8, 0x403f357a786c2268L    # 31.2089

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x3

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "alexandria"

    const-string v5, "\u0627\u0644\u0625\u0633\u0643\u0646\u062f\u0631\u064a\u0629"

    const-wide v6, 0x403f3339c0ebedfaL    # 31.2001

    const-wide v8, 0x403deb2fec56d5d0L    # 29.9187

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x4

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "tanta"

    const-string v5, "\u0637\u0646\u0637\u0627"

    const-wide v6, 0x403ec95810624dd3L    # 30.7865

    const-wide v8, 0x403f001a36e2eb1cL    # 31.0004

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x5

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "zagazig"

    const-string v5, "\u0627\u0644\u0632\u0642\u0627\u0632\u064a\u0642"

    const-wide v6, 0x403e9395810624ddL    # 30.5765

    const-wide v8, 0x403f810cb295e9e2L    # 31.5041

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x6

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "banha"

    const-string v5, "\u0628\u0646\u0647\u0627"

    const-wide v6, 0x403e774bc6a7ef9eL    # 30.466

    const-wide v8, 0x403f2f4f0d844d01L    # 31.1848

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/4 v2, 0x7

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "kafrelsheikh"

    const-string v5, "\u0643\u0641\u0631 \u0627\u0644\u0634\u064a\u062e"

    const-wide v6, 0x403f1bedfa43fe5dL    # 31.1091

    const-wide v8, 0x403ef14e3bcd35a8L    # 30.9426

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x8

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "damietta"

    const-string v5, "\u062f\u0645\u064a\u0627\u0637"

    const-wide v6, 0x403f6ae147ae147bL    # 31.4175

    const-wide v8, 0x403fd07c84b5dcc6L    # 31.8144

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x9

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "portsaid"

    const-string v5, "\u0628\u0648\u0631\u0633\u0639\u064a\u062f"

    const-wide v6, 0x403f43eab367a0f9L    # 31.2653

    const-wide v8, 0x404026a4a8c154caL    # 32.3019

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0xa

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "ismailia"

    const-string v5, "\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064a\u0644\u064a\u0629"

    const-wide v6, 0x403e98b439581062L    # 30.5965

    const-wide v8, 0x404022c083126e98L    # 32.2715

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0xb

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "suez"

    const-string v5, "\u0627\u0644\u0633\u0648\u064a\u0633"

    const-wide v6, 0x403df780346dc5d6L    # 29.9668

    const-wide v8, 0x4040465fd8adab9fL    # 32.5498

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0xc

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "damanhour"

    const-string v5, "\u062f\u0645\u0646\u0647\u0648\u0631"

    const-wide v6, 0x403f0ae147ae147bL    # 31.0425

    const-wide v8, 0x403e79096bb98c7eL    # 30.4728

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0xd

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "faiyum"

    const-string v5, "\u0627\u0644\u0641\u064a\u0648\u0645"

    const-wide v6, 0x403d4ef34d6a161eL    # 29.3084

    const-wide v8, 0x403ed7c1bda5119dL    # 30.8428

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0xe

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "benisuef"

    const-string v5, "\u0628\u0646\u064a \u0633\u0648\u064a\u0641"

    const-wide v6, 0x403d10ebedfa43feL    # 29.0661

    const-wide v8, 0x403f1972474538efL    # 31.0994

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0xf

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "minya"

    const-string v5, "\u0627\u0644\u0645\u0646\u064a\u0627"

    const-wide v6, 0x403c164c2f837b4aL    # 28.0871

    const-wide v8, 0x403ec305532617c2L    # 30.7618

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x10

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "asyut"

    const-string v5, "\u0623\u0633\u064a\u0648\u0637"

    const-wide v6, 0x403b2da5119ce076L    # 27.1783

    const-wide v8, 0x403f2f972474538fL    # 31.1859

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x11

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "sohag"

    const-string v5, "\u0633\u0648\u0647\u0627\u062c"

    const-wide v6, 0x403a8f212d773190L    # 26.5591

    const-wide v8, 0x403fb219652bd3c3L    # 31.6957

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x12

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "qena"

    const-string v5, "\u0642\u0646\u0627"

    const-wide v6, 0x403a27b4a2339c0fL    # 26.1551

    const-wide v8, 0x40405ba5e353f7cfL    # 32.716

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x13

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "luxor"

    const-string v5, "\u0627\u0644\u0623\u0642\u0635\u0631"

    const-wide v6, 0x4039afec56d5cfabL    # 25.6872

    const-wide v8, 0x404051de69ad42c4L    # 32.6396

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x14

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "aswan"

    const-string v5, "\u0623\u0633\u0648\u0627\u0646"

    const-wide v6, 0x403816c226809d49L    # 24.0889

    const-wide v8, 0x4040732ca57a786cL    # 32.8998

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x15

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "hurghada"

    const-string v5, "\u0627\u0644\u063a\u0631\u062f\u0642\u0629"

    const-wide v6, 0x403b4205bc01a36eL    # 27.2579

    const-wide v8, 0x4040e7e28240b780L    # 33.8116

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x16

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "matrouh"

    const-string v5, "\u0645\u0631\u0633\u0649 \u0645\u0637\u0631\u0648\u062d"

    const-wide v6, 0x403f5ab367a0f909L    # 31.3543

    const-wide v8, 0x403b3cbfb15b573fL    # 27.2373

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x17

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "arish"

    const-string v5, "\u0627\u0644\u0639\u0631\u064a\u0634"

    const-wide v6, 0x403f21d14e3bcd36L    # 31.1321

    const-wide v8, 0x4040e6d288ce703bL    # 33.8033

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x18

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "sharm"

    const-string v5, "\u0634\u0631\u0645 \u0627\u0644\u0634\u064a\u062e"

    const-wide v6, 0x403bf72474538ef3L    # 27.9654

    const-wide v8, 0x40412e4f765fd8aeL    # 34.3618

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x19

    aput-object v1, v0, v2

    new-instance v1, Lcom/waislamah/app/Cities$City;

    const-string v4, "kharga"

    const-string v5, "\u0627\u0644\u062e\u0627\u0631\u062c\u0629"

    const-wide v6, 0x403970624dd2f1aaL    # 25.439

    const-wide v8, 0x403e8f0068db8bacL    # 30.5586

    move-object v3, v1

    invoke-direct/range {v3 .. v9}, Lcom/waislamah/app/Cities$City;-><init>(Ljava/lang/String;Ljava/lang/String;DD)V

    const/16 v2, 0x1a

    aput-object v1, v0, v2

    sput-object v0, Lcom/waislamah/app/Cities;->ALL:[Lcom/waislamah/app/Cities$City;

    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static byId(Ljava/lang/String;)Lcom/waislamah/app/Cities$City;
    .locals 6

    .line 45
    const/4 v0, 0x0

    if-eqz p0, :cond_1

    .line 46
    sget-object v1, Lcom/waislamah/app/Cities;->ALL:[Lcom/waislamah/app/Cities$City;

    array-length v2, v1

    move v3, v0

    :goto_0
    if-ge v3, v2, :cond_1

    aget-object v4, v1, v3

    iget-object v5, v4, Lcom/waislamah/app/Cities$City;->id:Ljava/lang/String;

    invoke-virtual {v5, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v5

    if-eqz v5, :cond_0

    return-object v4

    :cond_0
    add-int/lit8 v3, v3, 0x1

    goto :goto_0

    .line 48
    :cond_1
    sget-object p0, Lcom/waislamah/app/Cities;->ALL:[Lcom/waislamah/app/Cities$City;

    aget-object p0, p0, v0

    return-object p0
.end method
