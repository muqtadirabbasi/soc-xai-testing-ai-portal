const STUDY_MANIFEST = {
  protocol_id: "ORE-47244-A6",
  qualtrics_exit_url: "https://uwaterloo.ca1.qualtrics.com/jfe/form/SV_es8HRdyIVOMqW6q",

  // Approved blinded cohort passkeys from Protocol #47244 Amendment 6
  // Maps each passkey to: Latin Square scenario sequence (S1-S4), crossover condition order (AB vs BA), and S5 benign design
  passkey_cohorts: {
    "12034": {
      group_label: "Cohort 1 (AB | S1-S2 -> S3-S4)",
      block1_cond: "A",
      block2_cond: "B",
      block1_scenarios: ["S1", "S2"],
      block2_scenarios: ["S3", "S4"],
      s5_cond: "A"
    },
    "21043": {
      group_label: "Cohort 2 (BA | S2-S1 -> S4-S3)",
      block1_cond: "B",
      block2_cond: "A",
      block1_scenarios: ["S2", "S1"],
      block2_scenarios: ["S4", "S3"],
      s5_cond: "B"
    },
    "34012": {
      group_label: "Cohort 3 (AB | S3-S4 -> S1-S2)",
      block1_cond: "A",
      block2_cond: "B",
      block1_scenarios: ["S3", "S4"],
      block2_scenarios: ["S1", "S2"],
      s5_cond: "A"
    },
    "43021": {
      group_label: "Cohort 4 (BA | S4-S3 -> S2-S1)",
      block1_cond: "B",
      block2_cond: "A",
      block1_scenarios: ["S4", "S3"],
      block2_scenarios: ["S2", "S1"],
      s5_cond: "B"
    }
  },

  // Primary Attack Scenarios (S1-S4) — 2 trials per scenario (1 TP, 1 FP) = 8 crossover trials
  scenarios: {
    S1: [
      {
        trial_id: "TEST_S1_TP", scenario: "S1", cert_id: "ALT1465",
        date: "2010-08-14", day_of_week: "Saturday", ground_truth: "THREAT", alert_type: "TP",
        anomaly_score: 0.097084, threshold: 0.044999,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S1_TP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S1_TP_DesignB_SHAP.png"
      },
      {
        trial_id: "TEST_S1_FP", scenario: "S1", cert_id: "ALT1465",
        date: "2010-08-11", day_of_week: "Wednesday", ground_truth: "BENIGN", alert_type: "FP",
        anomaly_score: 0.084528, threshold: 0.044999,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S1_FP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S1_FP_DesignB_SHAP.png"
      }
    ],
    S2: [
      {
        trial_id: "TEST_S2_TP", scenario: "S2", cert_id: "CIF1430",
        date: "2010-09-03", day_of_week: "Friday", ground_truth: "THREAT", alert_type: "TP",
        anomaly_score: 0.076740, threshold: 0.062714,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S2_TP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S2_TP_DesignB_SHAP.png"
      },
      {
        trial_id: "TEST_S2_FP", scenario: "S2", cert_id: "CIF1430",
        date: "2010-09-20", day_of_week: "Monday", ground_truth: "BENIGN", alert_type: "FP",
        anomaly_score: 0.072771, threshold: 0.062714,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S2_FP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S2_FP_DesignB_SHAP.png"
      }
    ],
    S3: [
      {
        trial_id: "TEST_S3_TP", scenario: "S3", cert_id: "CRD0272",
        date: "2010-07-16", day_of_week: "Friday", ground_truth: "THREAT", alert_type: "TP",
        anomaly_score: 0.077383, threshold: 0.069061,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S3_TP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S3_TP_DesignB_SHAP.png"
      },
      {
        trial_id: "TEST_S3_FP", scenario: "S3", cert_id: "CRD0272",
        date: "2010-06-22", day_of_week: "Tuesday", ground_truth: "BENIGN", alert_type: "FP",
        anomaly_score: 0.087040, threshold: 0.069061,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S3_FP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S3_FP_DesignB_SHAP.png"
      }
    ],
    S4: [
      {
        trial_id: "TEST_S4_TP", scenario: "S4", cert_id: "AMC1883",
        date: "2011-02-11", day_of_week: "Friday", ground_truth: "THREAT", alert_type: "TP",
        anomaly_score: 0.090206, threshold: 0.065964,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S4_TP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S4_TP_DesignB_SHAP.png"
      },
      {
        trial_id: "TEST_S4_FP", scenario: "S4", cert_id: "AMC1883",
        date: "2010-07-12", day_of_week: "Monday", ground_truth: "BENIGN", alert_type: "FP",
        anomaly_score: 0.085110, threshold: 0.065964,
        design_A_img: "assets/stimuli/testing/design_A_zscore/TEST_S4_FP_DesignA_Zscore.png",
        design_B_img: "assets/stimuli/testing/design_B_shap/TEST_S4_FP_DesignB_SHAP.png"
      }
    ]
  },

  // Standalone Benign Verification Scenario (S5) — Administered AFTER Block 2 NASA-TLX
  // Point these image paths to your generated benign control FP/TN examples in confusion_matrix_examples/
  standalone_s5_benign: [
    {
      trial_id: "S5_BENIGN_FP", scenario: "S5", cert_id: "AAB1302",
      date: "2010-10-18", day_of_week: "Monday", ground_truth: "BENIGN", alert_type: "FP",
      anomaly_score: 0.078120, threshold: 0.073538,
      design_A_img: "assets/stimuli/confusion_matrix_examples/CM_FP_BENIGN_AAB1302_DesignA.png",
      design_B_img: "assets/stimuli/confusion_matrix_examples/CM_FP_BENIGN_AAB1302_DesignB_SHAP.png"
    },
    {
      trial_id: "S5_BENIGN_TN", scenario: "S5", cert_id: "AAB1302",
      date: "2010-11-04", day_of_week: "Thursday", ground_truth: "BENIGN", alert_type: "TN",
      anomaly_score: 0.051410, threshold: 0.073538,
      design_A_img: "assets/stimuli/confusion_matrix_examples/CM_TN_BENIGN_AAB1302_DesignA.png",
      design_B_img: "assets/stimuli/confusion_matrix_examples/CM_TN_BENIGN_AAB1302_DesignB_SHAP.png"
    }
  ]
};
